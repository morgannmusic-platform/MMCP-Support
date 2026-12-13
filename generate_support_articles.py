from pathlib import Path

root = Path("m:/MMP/MMCP Support")

articles = [
    {
        "category": "artiste",
        "slug": "spotify-for-artists",
        "title": "Spotify for Artists",
        "description": "Créez, optimisez et sécurisez votre présence sur Spotify grâce à un profil artiste propre, des données utiles et une amélioration continue de votre stratégie.",
        "sections": [
            {"title": "1. Comprendre l'outil", "content": "Spotify for Artists sert de centre de pilotage pour votre présence musicale sur Spotify. Il permet de vérifier des éléments majeurs comme votre profil artiste, vos titres, leur performance et les informations clés pour votre développement.", "bullets": ["Utilisez votre espace pour vérifier les données de votre profil, les infos de sortie et le bon affichage de vos créations.", "Vérifiez que votre image, votre bio et vos liens sont cohérents avec votre identité artistique.", "Consultez régulièrement les performances pour comprendre ce qui attire l’audience."]},
            {"title": "2. Préparer un bon profil", "content": "Un profil artiste renforcé donne plus de crédibilité à votre musique et aide les auditeurs à mieux comprendre votre univers.", "bullets": ["Ajoutez une photo lisible, une bannière claire et une bio cohérente avec votre univers musical.", "Renseignez vos réseaux, votre site et vos liens directs vers vos contenus clés.", "Gardez votre image conforme à vos derniers projets pour rassurer le public."]},
            {"title": "3. Suivre la performance", "content": "La force de Spotify for Artists repose sur la lecture régulière des données et leur transformation en action.", "bullets": ["Contrôlez les écoutes par piste, par pays et par période pour repérer les meilleures tendances.", "Comparez les sorties récentes avec les précédentes afin d’ajuster votre cadence.", "Utilisez ces données pour orienter vos visuels, le ton de communication et vos futures sorties."]}
        ],
        "related": ["/artiste/spotify-artist-profile.html", "/artiste/spotify-analytics.html", "/artiste/apple-for-artists.html", "/revenus/royalties-spotify.html"]
    },
    {
        "category": "artiste",
        "slug": "spotify-artist-profile",
        "title": "Profil artiste Spotify",
        "description": "Un profil artiste clair et bien renseigné aide les auditeurs à vous identifier, à vous suivre et à découvrir votre musique plus facilement.",
        "sections": [
            {"title": "1. Une identité visible", "content": "Votre profil doit être lisible très rapidement. Les gens décident souvent en quelques secondes s’ils suivent ou non un artiste.", "bullets": ["Mettez une photo professionnelle et lisible sur mobile.", "Ajoutez une bannière qui reflète votre univers visuel.", "Écrivez une bio simple, directe et cohérente avec votre style."]},
            {"title": "2. Les liens utiles", "content": "Les liens du profil servent à orienter l’auditeur vers le reste de votre présence en ligne.", "bullets": ["Ajoutez votre site, Instagram, YouTube, TikTok et boutique si vous en avez.", "Vérifiez que les liens fonctionnent au moment de chaque sortie.", "Mettez à jour les liens lorsque vous lancez une campagne ou un projet."]},
            {"title": "3. Maintenir votre présence", "content": "Votre profil doit évoluer avec votre parcours artistique pour rester crédible et attractif.", "bullets": ["Ajoutez les derniers projets, singles, EP ou albums avec une logique claire.", "Mettez régulièrement à jour vos visuels et votre bio.", "Gardez une cohérence entre votre profil, vos réseaux et vos sorties."]}
        ],
        "related": ["/artiste/spotify-for-artists.html", "/artiste/artist-verification.html", "/artiste/apple-for-artists.html", "/sortie/metadata.html"]
    },
    {
        "category": "artiste",
        "slug": "spotify-analytics",
        "title": "Analyser vos performances Spotify",
        "description": "Comprendre vos écoutes, saves, zones géographiques et retombées vous aide à mieux piloter votre stratégie musicale.",
        "sections": [
            {"title": "1. Lire les chiffres", "content": "Spotify for Artists fournit des indicateurs utiles pour suivre les performances de vos morceaux et de votre audience.", "bullets": ["Analysez le nombre de streams, les saves et les listeners par titre.", "Comparez les performances par pays et par période.", "Regardez les sorties récentes et leur progression dans le temps."]},
            {"title": "2. Repérer les tendances", "content": "Les données parlent quand elles sont lues avec le bon contexte.", "bullets": ["Un morceau qui monte après 2 ou 3 semaines peut être à relancer.", "Une forte hausse sur un pays précis peut indiquer un public cible à développer.", "Les audiences de plateformes sociales et de playlist doivent être comparées."]},
            {"title": "3. Ajuster votre stratégie", "content": "L'analyse aide à décider de la prochaine étape: relance, clip, morceau, visuel ou calendrier de sortie.", "bullets": ["Utilisez les données pour choisir les morceaux à promouvoir.", "Mettez en place une communication ciblée selon les régions.", "Travaillez votre prochaine sortie à partir du retour de la précédente."]}
        ],
        "related": ["/artiste/spotify-for-artists.html", "/artiste/youtube-studio.html", "/revenus/dashboard-royalties.html", "/artiste/spotify-artist-profile.html"]
    },
    {
        "category": "artiste",
        "slug": "apple-for-artists",
        "title": "Apple for Artists",
        "description": "Apple for Artists permet de mieux comprendre votre présence sur Apple Music et d’optimiser votre image et vos performances.",
        "sections": [
            {"title": "1. Identifier votre présence", "content": "Une bonne présence sur Apple Music passe par l’image, les informations et la cohérence de votre univers artistique.", "bullets": ["Confirmez votre profil, les coordonnées artistiques et le style visuel.", "Vérifiez les liens vers vos réseaux et autres contenus.", "Gardez une esthétique cohérente avec votre marque et vos sorties."]},
            {"title": "2. Suivre la performance", "content": "Apple Music donne des repères utiles sur la croissance de vos titres et le comportement de vos auditeurs.", "bullets": ["Analysez le nombre d’écoutes et leurs tendances par région.", "Comparez les morceaux les plus récents et les plus anciens.", "Repérez les publics qui réagissent le plus à votre univers."]},
            {"title": "3. Aligner stratégie et publication", "content": "L’exploit de la présence sur Apple Music repose sur la cohérence entre le son, les visuels et le positionnement artistique.", "bullets": ["Mettez en scène vos sorties dans le ton de votre univers.", "Travaillez vos visuels et vos messages pour renforcer l’identité.", "Voyez chaque sortie comme un élément du parcours de votre carrière."]}
        ],
        "related": ["/artiste/apple-music-release.html", "/artiste/amazon-music-for-artists.html", "/artiste/spotify-for-artists.html", "/revenus/royalties-apple.html"]
    },
    {
        "category": "artiste",
        "slug": "apple-music-release",
        "title": "Préparer une sortie Apple Music",
        "description": "Préparez vos fichiers, vos visuels et vos données pour un lancement propre sur Apple Music et une meilleure diffusion.",
        "sections": [
            {"title": "1. Vérifier les fichiers", "content": "Avant de publier sur Apple Music, le fichier doit être propre, lisible et compatible avec les standards de diffusion.", "bullets": ["Contrôlez le master final sur plusieurs systèmes d’écoute.", "Vérifiez la bonne durée, le nommage et les métadonnées.", "Assurez-vous de la cohérence visuelle et sonore."]},
            {"title": "2. Contrôler les métadonnées", "content": "Les informations de votre piste et de votre sortie doivent être précisément renseignées avant la mise en ligne.", "bullets": ["Vérifiez le titre, le featuring, le genre et les crédits.", "Contrôlez les codes ISRC et l’identité artistique.", "Gardez la même logique entre votre dashboard et vos fichiers."]},
            {"title": "3. Organiser le lancement", "content": "L’annonce et la publication doivent être préparées pour maximiser le potentiel d’écoute.", "bullets": ["Préparez la campagne plus tôt que la date de sortie.", "Alignez visuels, réseaux et message autour de la même idée.", "Gardez les actions de communication en cohérence avec votre univers."]}
        ],
        "related": ["/artiste/apple-for-artists.html", "/sortie/metadata.html", "/sortie/creer.html", "/sortie/pochette.html"]
    },
    {
        "category": "artiste",
        "slug": "amazon-music-for-artists",
        "title": "Amazon Music for Artists",
        "description": "Amazon Music peut devenir un canal important lorsqu’il est accompagné d’une image solide et d’une compréhension claire des performances.",
        "sections": [
            {"title": "1. Comprendre le canal", "content": "Amazon Music permet d’atteindre une audience connectée et variée, notamment via une expérience music streaming et appareils multiples.", "bullets": ["Assurez-vous que votre identité visuelle est lisible sur mobile.", "Gardez un profil et des liens cohérents avec vos autres plateformes.", "Travaillez la qualité de vos visuels et messages pour rassurer l’auditeur."]},
            {"title": "2. Protéger votre présence", "content": "Une présence forte sur Amazon Music dépend surtout de la qualité des données et de la cohérence globale de votre activité.", "bullets": ["Vérifiez vos titres, crédits et fichiers de sortie.", "Surveillez votre profil pour éviter les erreurs de données.", "Ajustez vos visuels et links quand votre parcours évolue."]},
            {"title": "3. Exploiter les performances", "content": "Les chiffres disponibles sur Amazon Music aident à mieux orienter votre stratégie de distribution et de communication.", "bullets": ["Comparez les performances entre Amazon, Spotify et Apple Music.", "Repérez les régions qui répondent le mieux à votre musique.", "Allez chercher plus de cohérence entre votre communication et les résultats observés."]}
        ],
        "related": ["/artiste/apple-for-artists.html", "/artiste/spotify-for-artists.html", "/revenus/royalties-amazon.html", "/sortie/calendrier-sorties.html"]
    },
    {
        "category": "artiste",
        "slug": "youtube-studio",
        "title": "YouTube Studio",
        "description": "Gérez vos vidéos, votre chaîne et vos performances avec YouTube Studio pour mieux piloter votre présence visuelle et musicale.",
        "sections": [
            {"title": "1. Accéder à votre tableau de bord", "content": "YouTube Studio centralise vos vidéos, votre contenu, vos statistiques et les détails de votre chaîne.", "bullets": ["Vérifiez le contenu publié, les miniatures et les descriptifs.", "Surveillez les performances en temps réel et la croissance de vos vues.", "Gardez les paramètres de chaîne cohérents avec votre image."]},
            {"title": "2. Optimiser le contenu", "content": "Les bons visuels et une bonne structure de contenu aident la découverte et la fidélisation.", "bullets": ["Mettez en évidence un titre clair et une miniature lisible.", "Ajoutez des descriptions utiles et des liens vers votre musique.", "Publiez des teasers ou clips cohérents avec la sortie musicale."]},
            {"title": "3. Suivre les résultats", "content": "YouTube Studio est un outil de mesure et d’ajustement très utile pour comprendre le public.", "bullets": ["Suivez les vues, les minutes regardées et les sources de trafic.", "Comparez les contenus qui génèrent le plus d’intérêt.", "Ajustez votre calendrier et les formats de contenu selon les résultats."]}
        ],
        "related": ["/artiste/deezer-for-creators.html", "/artiste/artist-verification.html", "/revenus/royalties-youtube.html", "/artiste/oac.html"]
    },
    {
        "category": "artiste",
        "slug": "deezer-for-creators",
        "title": "Deezer for Creators",
        "description": "Gérez votre présence sur Deezer dans une logique plus artistique et plus stratégique pour mieux développer votre audience.",
        "sections": [
            {"title": "1. Renseigner votre identité", "content": "La présence sur Deezer doit être claire, esthétique et cohérente avec votre identité globale.", "bullets": ["Vérifiez le nom, les visuels et la bio de votre artiste.", "Ajoutez vos liens vers les principaux réseaux et contenus.", "Utilisez les mêmes repères visuels que sur les autres plateformes."]},
            {"title": "2. Lire les données", "content": "Les performances observées sur Deezer permettent d’ajuster votre parcours et votre stratégie promotionnelle.", "bullets": ["Comparez les écoutes et la progression par titre.", "Observez les marchés qui fonctionnent le mieux.", "Tenez compte des résultats pour renforcer vos prochaines sorties."]},
            {"title": "3. Construire une stratégie cohérente", "content": "Le succès sur une plateforme ne repose pas seulement sur la musique, mais sur la clarté de la présence artistique.", "bullets": ["Ajoutez des contenus et messages lisibles.", "Gardez vos visuels alignés avec votre image de marque.", "Assurez-vous que la musique et la communication se complètent."]}
        ],
        "related": ["/artiste/youtube-studio.html", "/artiste/spotify-for-artists.html", "/revenus/royalties-deezer.html", "/artiste/artist-verification.html"]
    },
    {
        "category": "artiste",
        "slug": "artist-verification",
        "title": "Vérification de votre profil artiste",
        "description": "Vérifiez votre identité artistique et vos informations de compte pour sécuriser votre présence et éviter les soucis de validation.",
        "sections": [
            {"title": "1. Contrôler les informations", "content": "Avant une campagne ou une sortie importante, il faut vérifier que votre profil est propre et conforme aux standards attendus.", "bullets": ["Vérifiez la cohérence du nom d’artiste, de la bio et des liens.", "Confirmez le genre, les informations de contact et les profils sociaux.", "Mettez à jour les données si votre parcours a évolué."]},
            {"title": "2. Sécuriser l’accès", "content": "La protection du compte joue aussi un rôle direct dans votre crédibilité et la continuité de votre activité.", "bullets": ["Utilisez un mot de passe unique et fiable.", "Gardez un accès de secours pour votre mail ou compte associé.", "Vérifiez les accès partagés si vous travaillez en équipe."]},
            {"title": "3. Préparer la prochaine étape", "content": "Une vérification claire aide à préparer les sorties, les demandes de support et les validations de droits.", "bullets": ["Centralisez vos informations et documents utiles.", "Gardez une trace des mises à jour de votre profil.", "Répondez rapidement aux demandes éventuelles de validation."]}
        ],
        "related": ["/artiste/spotify-artist-profile.html", "/compte/identite-verification.html", "/compte/connexion-securite.html", "/artiste/youtube-studio.html"]
    },
    {
        "category": "argent",
        "slug": "retraits",
        "title": "Comment faire des retraits",
        "description": "Réalisez un retrait proprement, vérifiez les seuils et évitez les erreurs fréquentes avant de demander votre paiement.",
        "sections": [
            {"title": "1. Vérifier vos revenus", "content": "Avant de demander un retrait, il faut s’assurer que les montants sont bien disponibles et validés.", "bullets": ["Vérifiez le solde disponible dans votre tableau de bord.", "Contrôlez que le montant est bien au-dessus du seuil minimum.", "Assurez-vous que votre compte est conforme aux informations demandées."]},
            {"title": "2. Choisir le bon mode", "content": "Le retrait dépend du mode de paiement disponible et de vos informations de compte.", "bullets": ["Choisissez la méthode active et compatible avec votre pays.", "Vérifiez la méthode avant de lancer la demande.", "Confirmez que les coordonnées sont correctes et à jour."]},
            {"title": "3. Suivre le traitement", "content": "Le retrait suit un processus de validation avant d’être exécuté par la plateforme ou le système bancaire.", "bullets": ["Surveillez les notifications et les dates d’exécution.", "Répondez rapidement à toute demande complémentaire.", "Gardez une trace de l’historique de vos retraits pour votre gestion."]}
        ],
        "related": ["/argent/retraits-methodes.html", "/argent/retraits-seuils.html", "/argent/retraits-taxes.html", "/revenus/dashboard-royalties.html"]
    },
    {
        "category": "argent",
        "slug": "retraits-methodes",
        "title": "Modes de retrait disponibles",
        "description": "Choisissez la méthode la plus adaptée à votre situation pour recevoir vos revenus dans les meilleurs délais.",
        "sections": [
            {"title": "1. Identifier les méthodes proposées", "content": "Les modes de paiement disponibles peuvent varier selon votre pays, votre type de compte et le système de paiement retenu.", "bullets": ["Vérifiez les options actuelles dans votre espace de paiement.", "Assurez-vous de la compatibilité avec votre pays et votre méthode bancaire.", "Mettez à jour les détails si vos informations ont changé."]},
            {"title": "2. Évaluer les délais", "content": "Le temps d’arrivée de vos fonds dépend du mode choisi et du traitement interne.", "bullets": ["Certains modes sont plus rapides selon votre banque ou service.", "Les dates peuvent être influencées par les week-ends ou les jours fériés.", "Les demandes peuvent être régulées selon la période de paiement."]},
            {"title": "3. Prévenir les erreurs", "content": "Une mauvaise méthode ou des détails incohérents peuvent retarderaient votre retrait.", "bullets": ["Confirmez vos informations avant de lancer la demande.", "Ne changez pas la méthode au dernier moment si un retrait est déjà en cours.", "Gardez une trace de vos méthodes actives et de leurs changements."]}
        ],
        "related": ["/argent/retraits.html", "/argent/verification-paiement.html", "/compte/donnees-personnelles.html", "/argent/factures.html"]
    },
    {
        "category": "argent",
        "slug": "retraits-seuils",
        "title": "Seuils de retrait et délais",
        "description": "Comprenez les seuils minimums de retrait et les délais associés pour mieux organiser vos revenus et vos paiements.",
        "sections": [
            {"title": "1. Déterminer le seuil minimum", "content": "Un retrait ne peut souvent être demandé qu’à partir d’un montant minimum défini par le système.", "bullets": ["Vérifiez le seuil exact dans votre dashboard ou votre rubrique paiement.", "Rappelez-vous que le seuil peut dépendre du mode de retrait.", "Le solde affiché doit correspondre à un montant validé et disponible."]},
            {"title": "2. Lire les délais", "content": "Le traitement d’un retrait peut prendre du temps selon la période, la méthode et les validations internes.", "bullets": ["Les délais peuvent être plus longs pendant les périodes de reporting.", "Une demande en fin de semaine peut être traitée plus tard.", "Les demandes plus importantes peuvent demander une vérification supplémentaire."]},
            {"title": "3. Planifier vos revenus", "content": "Une bonne compréhension des seuils et délais vous aide à mieux gérer votre trésorerie.", "bullets": ["Anticipez les moments où votre solde peut atteindre le seuil.", "Suivez le dashboard avant de faire une demande.", "Gardez une vue claire sur vos revenus et vos montants disponibles."]}
        ],
        "related": ["/argent/retraits.html", "/revenus/recapitulatif-mensuel.html", "/revenus/dashboard-royalties.html", "/argent/retraits-taxes.html"]
    },
    {
        "category": "argent",
        "slug": "retraits-taxes",
        "title": "Taxes et fiscalité des retraits",
        "description": "Renseignez-vous sur les règles fiscales pouvant s’appliquer à vos revenus et à vos retraits afin d’éviter les surprises.",
        "sections": [
            {"title": "1. Vérifier la règle applicable", "content": "Les revenus et retraits peuvent être soumis à des obligations selon le pays, la structure et votre statut.", "bullets": ["Conservez vos informations fiscales et bancaires à jour.", "Repérez les éléments applicables à votre situation personnelle.", "Vérifiez s’il existe des obligations de déclaration ou de retenue."]},
            {"title": "2. Contrôler le montant reçu", "content": "Le solde net peut être différent du revenu brut selon les frais ou validations.", "bullets": ["Comparez les montants visibles dans le dashboard et le montant de retrait final.", "Évaluez la présence de frais de service ou de taxes applicables.", "Gardez un historique clair pour vos justificatifs."]},
            {"title": "3. Organiser votre comptabilité", "content": "Une bonne gestion documentaire aide à la fiscalité et aux futures demandes de support.", "bullets": ["Conservez vos retraits et relevés bancaires.", "Gardez les informations de paiement et de facturation en ordre.", "Notez les changements de compte ou de méthode de retrait."]}
        ],
        "related": ["/argent/retraits.html", "/argent/factures.html", "/compte/donnees-personnelles.html", "/revenus/calcul-royalties.html"]
    },
    {
        "category": "argent",
        "slug": "factures",
        "title": "Factures et paiements",
        "description": "Suivez vos factures, abonnements et paiements pour mieux gérer votre budget et éviter les retards sur vos services.",
        "sections": [
            {"title": "1. Comprendre la facturation", "content": "La facturation sert à suivre les services actifs, les frais et les paiements liés à votre activité.", "bullets": ["Vérifiez chaque facture pour éviter les erreurs ou doublons.", "Contrôlez les informations de facturation et de TVA si applicable.", "Gardez les documents pour votre comptabilité ou vos justificatifs."]},
            {"title": "2. Diagnostiquer un problème de paiement", "content": "Un paiement peut être refusé à cause d’une carte, d’un compte ou d’une mise à jour d’information.", "bullets": ["Contrôlez les dernières informations de paiement enregistrées.", "Vérifiez le statut des moyens de paiement activés.", "Réagissez vite si vous voyez un paiement en échec ou bloqué."]},
            {"title": "3. Préparer les prochaines factures", "content": "Un bon suivi des factures évite les erreurs sur les abonnements et les paiements futurs.", "bullets": ["Vérifiez les services activés et les renouvellements.", "Mettez à jour les infos de facturation si votre structure ou votre compte change.", "Gardez un historique clair des montants payés et validés."]}
        ],
        "related": ["/argent/retraits.html", "/argent/verification-paiement.html", "/compte/donnees-personnelles.html", "/argent/commissions.html"]
    },
    {
        "category": "argent",
        "slug": "verification-paiement",
        "title": "Vérification du paiement",
        "description": "Contrôlez la validité des moyens de paiement et les détails enregistrés pour éviter les blocages ou retards de transaction.",
        "sections": [
            {"title": "1. Vérifier les données", "content": "Une seule erreur dans le compte ou la carte peut provoquer un échec de paiement.", "bullets": ["Vérifiez le titulaire, la date d’expiration et le numéro de carte.", "Confirmez l’adresse de facturation associée.", "Vérifiez les comptes ou wallets qu’il reste actifs."]},
            {"title": "2. Suivre l’état des paiements", "content": "Le suivi des paiements permet d’anticiper les refus et de sécuriser votre trésorerie.", "bullets": ["Contrôlez les messsages de paiement et d’échec.", "Notez les montants ou dates de transaction pour chaque service.", "Vérifiez les demandes de validation de paiement ou de vérification."]},
            {"title": "3. Réagir à un problème", "content": "Un échec peut parfois être lié à la méthode de paiement ou à la sécurité du compte.", "bullets": ["Contactez le support si le paiement reste refusé malgré des infos correctes.", "Vérifiez si la carte ou la méthode a changé ou a été bloquée.", "Conservez les captures ou confirmations pour la demande d’aide."]}
        ],
        "related": ["/argent/factures.html", "/argent/retraits.html", "/compte/connexion-securite.html", "/compte/support-demande.html"]
    },
    {
        "category": "compte",
        "slug": "connexion-securite",
        "title": "Connexion et sécurité du compte",
        "description": "Protégez votre compte, gérez les accès et limitez les risques de blocage ou d’erreur de connexion.",
        "sections": [
            {"title": "1. Sécuriser l’accès", "content": "Le compte doit être protégé dès le départ pour limiter les risques d’accès non autorisé ou de blocage de votre activité.", "bullets": ["Utilisez des mots de passe forts et uniques.", "Vérifiez si l’authentification supplémentaire est disponible.", "Surveillez les appareils ou sessions connectés."]},
            {"title": "2. Résoudre un souci de connexion", "content": "Les blocages de connexion viennent souvent d’erreurs de saisie ou d’un appareil qui n’est pas à jour.", "bullets": ["Vérifiez l’adresse mail et le mot de passe.", "Essayez un autre navigateur ou un mode de navigation privé.", "Supprimez les anciens accès ou anciennes sessions si besoin."]},
            {"title": "3. Préparer un accès de secours", "content": "Un vrai plan de secours évite les interruptions de travail et les retards sur vos sorties.", "bullets": ["Gardez une adresse mail secondaire fiable.", "Enregistrez les mots de passe dans un gestionnaire sécurisé.", "Préparez les informations nécessaires pour un regain d’accès rapide."]}
        ],
        "related": ["/compte/profil-artiste.html", "/compte/identite-verification.html", "/artiste/artist-verification.html", "/compte/support-demande.html"]
    },
    {
        "category": "compte",
        "slug": "profil-artiste",
        "title": "Compléter votre profil artiste",
        "description": "Un profil bien renseigné inspire confiance et aide les auditeurs à comprendre votre identité et votre activité.",
        "sections": [
            {"title": "1. Les informations essentielles", "content": "Le profil artiste centralise votre identité, votre message et vos liens clés.", "bullets": ["Ajoutez votre biographie, liens et visuels de façon claire.", "Vérifiez les informations artistiques de base.", "Mettez à jour votre présence à chaque évolution de votre carrière."]},
            {"title": "2. Les liens utiles", "content": "Les liens doivent orienter l’auditeur vers votre musique, votre site et vos réseaux.", "bullets": ["Ajoutez vos réseaux sociaux et votre site officiel.", "Contrôlez les liens et leur cohérence.", "Teste-les avant la date de sortie pour éviter les erreurs."]},
            {"title": "3. Évoluer dans le temps", "content": "Le profil est un outil vivant qui doit suivre les sorties et l’évolution de votre identité.", "bullets": ["Mettez à jour votre bio avec chaque projet majeur.", "Gardez les visuels cohérents entre vos plateformes.", "Ne laissez pas un profil obsolète ou incomplet sur le long terme."]}
        ],
        "related": ["/compte/connexion-securite.html", "/artiste/spotify-artist-profile.html", "/artiste/apple-for-artists.html", "/compte/label-gestion.html"]
    },
    {
        "category": "compte",
        "slug": "identite-verification",
        "title": "Vérification d’identité",
        "description": "Vérifiez précisément vos informations personnelles et artistiques pour sécuriser les paiements, les sorties et les demandes de support.",
        "sections": [
            {"title": "1. Pourquoi c’est important", "content": "La vérification d’identité permet de sécuriser la relation entre le compte et les services associés.", "bullets": ["Vérifiez le bon nom, la bonne structure et les informations financières.", "Contrôlez les éventuels doublons ou différences de nom entre vos comptes.", "Assurez-vous que les données sont cohérentes sur toutes les plateformes."]},
            {"title": "2. Préparer les documents", "content": "Les documents et justificatifs doivent être organisés pour faciliter les vérifications.", "bullets": ["Gardez à disposition votre pièce d’identité ou justificatif nécessaire.", "Vérifiez l’exactitude des informations bancaires et fiscales.", "Conservez la trace de vos changements de données."]},
            {"title": "3. Éviter les blocages", "content": "Les erreurs de vérification peuvent retarder la validation, la mise en ligne ou les paiements.", "bullets": ["Vérifiez chaque donnée avant confirmation.", "Répondez vite à toute demande complémentaire.", "Ne laissez pas des informations incohérentes ou obsolètes dans votre compte."]}
        ],
        "related": ["/compte/connexion-securite.html", "/compte/donnees-personnelles.html", "/argent/retraits.html", "/artiste/artist-verification.html"]
    },
    {
        "category": "compte",
        "slug": "donnees-personnelles",
        "title": "Données personnelles et droits",
        "description": "Gérez les informations liées à votre compte pour sécuriser l’accès et les paiements associés à votre activité artistique.",
        "sections": [
            {"title": "1. Renseigner les bonnes données", "content": "Les informations du compte doivent être franches, complets et à jour pour les paiements, les comptes pour déposer et les validations.", "bullets": ["Vérifiez votre adresse mail principale et les coordonnées de contact.", "Mettez à jour votre numéro de téléphone et votre adresse si nécessaire.", "Contrôlez les données de facturation et de paiement."]},
            {"title": "2. Modifier les infos", "content": "Ine modification de données importante doit être gérée avec soin pour ne pas créer de divergence.", "bullets": ["Mettez à jour vos informations sans attendre le dernier moment.", "Vérifiez la cohérence entre les informations de facturation et du compte.", "Conservez les changements dans votre historique de gestion."]},
            {"title": "3. Protéger vos données", "content": "Une mauvaise information peut avoir un impact sur les paiements et les démarches de support.", "bullets": ["Ne gardez pas d’anciennes données incohérentes inutilisées.", "Suivez les mises à jour de votre compte et de votre structure.", "Gardez des traces de données importantes pour vos prochaines étapes."]}
        ],
        "related": ["/compte/profil-artiste.html", "/argent/retraits.html", "/argent/factures.html", "/compte/support-demande.html"]
    },
    {
        "category": "compte",
        "slug": "permissions",
        "title": "Permissions et accès du compte",
        "description": "Définissez les bons accès et les bons rôles pour sécuriser votre compte, vos sorties et vos revenus.",
        "sections": [
            {"title": "1. Définir les rôles", "content": "Les rôles doivent être clairs pour qu’il n’y ait ni confusion ni erreur dans la gestion de la structure.", "bullets": ["Déterminez qui peut consulter les revenus et qui peut modifier les sorties.", "Gardez les accès adaptés à chaque fonction.", "Revoyez les droits régulièrement si votre équipe évolue."]},
            {"title": "2. Éviter les erreurs", "content": "Un mauvais accès peut ralentir votre activité ou créer des problèmes de sécurité.", "bullets": ["Ne donnez pas des droits trop grands sans besoin.", "Retirez les accès inactifs ou dépassés.", "Vérifiez régulièrement la liste des collaborateurs."]},
            {"title": "3. Documenter les responsabilités", "content": "Une bonne gestion du compte passe par la clarté des responsabilités.", "bullets": ["Définissez les rôles de toutes les personnes concernées.", "Gardez une trace des validations de sortie ou de paiement.", "Déterminez qui peut être contacté pour les questions critiques."]}
        ],
        "related": ["/compte/connexion-securite.html", "/compte/label-gestion.html", "/sortie/creer.html", "/compte/support-demande.html"]
    },
    {
        "category": "compte",
        "slug": "notifications",
        "title": "Notifications et alertes",
        "description": "Configurez les alertes utiles pour ne pas manquer une validation, un paiement ou un changement sur votre compte.",
        "sections": [
            {"title": "1. Choisir les bons signaux", "content": "Les notifications servent à gagner du temps et à réagir vite aux événements importants.", "bullets": ["Activez les alertes liées aux validations, rejets et paiements.", "Suivez les changements sur votre compte et vos sorties.", "Mettez en place les alertes jugées prioritaires pour votre activité."]},
            {"title": "2. Gérer le bruit", "content": "Trop d’alertes peuvent devenir une distraction et diluer l’attention.", "bullets": ["Gardez les alertes essentielles uniquement.", "Réduisez les notifications trop générales.", "Classez les alertes par ordre de priorité."]},
            {"title": "3. Réagir vite", "content": "Une bonne alerte évite parfois des blocs ou retards sur des sorties ou paiements importants.", "bullets": ["Répondez vite aux demandes de validation ou de support.", "Contrôlez les notifications autour d’une date de sortie.", "Suivez les alertes de revenus et retraits pour rester serein."]}
        ],
        "related": ["/compte/connexion-securite.html", "/sortie/statut.html", "/argent/retraits.html", "/compte/support-demande.html"]
    },
    {
        "category": "compte",
        "slug": "label-gestion",
        "title": "Gérer un label ou une structure",
        "description": "Organisez la gestion d’un label, d’un collectif ou d’une structure artistique pour sécuriser vos projets et vos partenariats.",
        "sections": [
            {"title": "1. Clarifier la structure", "content": "Une organisation claire évite beaucoup d’erreurs entre les comptes, les sorties et les responsabilités.", "bullets": ["Définissez les rôles entre artiste, manager et équipe.", "Gardez une vue claire des comptes et catalogues associés.", "Assurez-vous que les responsabilités sont explicites."]},
            {"title": "2. Centraliser les données", "content": "Des données propres sont essentielles dans les structures musicales complexes.", "bullets": ["Centralisez les profils artistiques et les sorties.", "Supprimez les doublons ou comptes obsolètes.", "Renseignez correctement les identités et les fichiers associés."]},
            {"title": "3. Préparer les sorties", "content": "Un bon planning structure les campagnes et les validations pour les sorties de votre label ou structure.", "bullets": ["Centralisez les dates de publication et les livraisons.", "Définissez un niveau de validation pour chaque sortie.", "Gardez vos visuels et données à jour avant publication."]}
        ],
        "related": ["/compte/profil-artiste.html", "/sortie/creer.html", "/compte/permissions.html", "/compte/support-demande.html"]
    },
    {
        "category": "compte",
        "slug": "support-demande",
        "title": "Faire une demande de support",
        "description": "Posez une demande claire et complète pour aller plus vite dans la résolution du problème ou de la question soulevée.",
        "sections": [
            {"title": "1. Préparer la demande", "content": "Le support réagit mieux à une demande structurée et précise qu’à un message très vague.", "bullets": ["Décrivez le contexte du problème au plus près.", "Indiquez le nom du compte, du projet ou de la piste concernée.", "Donnez la date, le statut ou le message d’erreur si possible."]},
            {"title": "2. Ajouter les bons éléments", "content": "Les bons éléments de contexte permettent de trouver la bonne piste de résolution plus rapidement.", "bullets": ["Ajoutez une capture d’écran ou un exemple de message.", "Précisez la plateforme ou la section concernée.", "Expliquez si le souci est avant ou après la publication."]},
            {"title": "3. Suivre la demande", "content": "Le suivi est souvent déterminant dans l’efficacité du support.", "bullets": ["Conservez la confirmation de réception.", "Répondez vite aux demandes supplémentaires.", "Notez les réponses utiles pour les demandes futures."]}
        ],
        "related": ["/compte/connexion-securite.html", "/sortie/statut.html", "/argent/retraits.html", "/sortie/creer.html"]
    },
    {
        "category": "revenus",
        "slug": "calcul-royalties",
        "title": "Calcul des royalties",
        "description": "Découvrez comment les royalties sont calculées, réparties et suivies selon les plateformes et les modèles de distribution.",
        "sections": [
            {"title": "1. Comprendre le principe", "content": "Les royalties proviennent de la valorisation de vos écoutes, ventes ou usages de votre musique sur différents services.", "bullets": ["Le montant dépend de la plateforme, du pays et de la mécanique de monétisation.", "Les recencements des streams et usages sont consolidés suivant la période de reporting.", "Un morceau peut générer de manière différente selon le service ou le type d’écoute."]},
            {"title": "2. Lire votre dashboard", "content": "Le dashboard aide à repérer les grosses tendances sur les revenus et les performances.", "bullets": ["Comparez les revenus par plateforme et par sortie.", "Repérez les mois ou régions les plus performants.", "Surveillez les écart de performance pour ajuster votre stratégie."]},
            {"title": "3. Réduire les erreurs", "content": "Un bon suivi des métadonnées, crédits et données de sortie limite les confusions sur les royalties.", "bullets": ["Vérifiez les informations de sortie et de catalogue.", "Contrôlez les featuring, remixes et droits associés.", "Mettez à jour les données si un projet évolue."]}
        ],
        "related": ["/revenus/royalties-spotify.html", "/revenus/dashboard-royalties.html", "/argent/retraits.html", "/sortie/metadata.html"]
    },
    {
        "category": "revenus",
        "slug": "royalties-spotify",
        "title": "Royalties Spotify",
        "description": "Comprenez les revenus générés sur Spotify et les facteurs qui peuvent influencer leur montant ou leur évolution.",
        "sections": [
            {"title": "1. Comprendre le stream Spotify", "content": "Un stream ne correspond pas à un montant universel. Il dépend du marché, du type d’écoute et des mécanismes de monétisation.", "bullets": ["Les revenus varient selon le pays et le type d’audience.", "La manière d’écouter peut modifier la répartition de la monétisation.", "L’information est consolidée dans les rapports de revenus."]},
            {"title": "2. Lire les résultats", "content": "Le suivi de vos performances sur Spotify doit se faire à plusieurs niveaux.", "bullets": ["Comparez les morceaux selon leur progression.", "Repérez les pays qui génèrent le plus de streams.", "Observez les retombées de vos campagnes et sorties."]},
            {"title": "3. Développer l’effet", "content": "La stratégie de promotion doit s’appuyer sur les performances et sur la cohérence de votre présence artistique.", "bullets": ["Travaillez la qualité de la musique et de vos visuels.", "Utilisez les données de Spotify for Artists pour ajuster votre communication.", "Gardez un calendrier de sortie clair pour maintenir le momentum."]}
        ],
        "related": ["/artiste/spotify-for-artists.html", "/revenus/calcul-royalties.html", "/revenus/royalties-apple.html", "/artiste/spotify-analytics.html"]
    },
    {
        "category": "revenus",
        "slug": "royalties-apple",
        "title": "Royalties Apple Music",
        "description": "Suivez les revenus générés sur Apple Music et comparez-les avec d’autres plateformes pour mieux piloter votre activité.",
        "sections": [
            {"title": "1. Comprendre la logique", "content": "Apple Music est un canal important dans le portefeuille global de revenus d’un artiste.", "bullets": ["Le montant des recettes dépend du volume d’écoute et de la région.", "Les types de services offerts et les offres premium peuvent modifier la monétisation.", "La distribution et les standards de qualité influencent aussi le résultat."]},
            {"title": "2. Évaluer vos performances", "content": "Le suivi par sortie, par pays et par période aide à comprendre vos tendances.", "bullets": ["Comparez Apple Music avec Spotify et d’autres plateformes.", "Repérez les morceaux qui montent et ceux qui stagnent.", "Mesurez la corrélation entre promotion et croissance."]},
            {"title": "3. Relier résultat et action", "content": "La concertation de la musique et du marketing change souvent les résultats observés.", "bullets": ["Une bonne campagne aide à mieux exploiter la présence sur Apple Music.", "Un profil cohérent participe à cette perception de qualité.", "Traitez chaque sortie comme un élément d’un parcours complet."]}
        ],
        "related": ["/artiste/apple-for-artists.html", "/revenus/calcul-royalties.html", "/revenus/royalties-spotify.html", "/artiste/apple-music-release.html"]
    },
    {
        "category": "revenus",
        "slug": "royalties-amazon",
        "title": "Royalties Amazon Music",
        "description": "Comprenez les revenus générés sur Amazon Music et l’impact de votre stratégie de distribution et de présence artistique.",
        "sections": [
            {"title": "1. Écouter les données", "content": "Amazon Music fait partie des espaces les plus utiles à surveiller lorsqu’on souhaite diversifier les sources de revenus.", "bullets": ["Comparez les écoutes par région et par sortie.", "Identifiez les morceaux qui fonctionnent le mieux sur ce canal.", "Mettez en lien le résultat avec les campagnes de communication."]},
            {"title": "2. Interpréter les revenus", "content": "Les revenus peuvent différer selon la zone géographique et le mode de consommation.", "bullets": ["L’audience d’Amazon Music n’est pas toujours la même que sur d’autres services.", "Les performances dépendent aussi de la qualité des données de votre catalogue.", "Un bon reporting aide à éviter les mauvais interprétations."]},
            {"title": "3. Planifier la suite", "content": "Le vrai objectif est d’augmenter la valeur de chaque sortie, pas seulement le nombre d’écoutes.", "bullets": ["Travaillez la cohérence visuelle autant que musicale.", "Renforcez les contenus en fonction des résultats.", "Mettez en place un plan de promotion solide sur plusieurs plateformes."]}
        ],
        "related": ["/artiste/amazon-music-for-artists.html", "/revenus/royalties-spotify.html", "/revenus/dashboard-royalties.html", "/sortie/calendrier-sorties.html"]
    },
    {
        "category": "revenus",
        "slug": "royalties-youtube",
        "title": "Royalties YouTube",
        "description": "Suivez la monétisation de vos contenus YouTube et analysez les sources de revenus liées à votre présence visuelle et musicale.",
        "sections": [
            {"title": "1. Identifier les sources", "content": "YouTube peut générer des revenus via plusieurs mécanismes, notamment selon les contenus musicaux ou les vidéos associées.", "bullets": ["Comparez les performances de vos vidéos et de vos contenus musicaux.", "Analysez les vues et minutes de lecture comme éléments de suivi.", "Regardez où les gens viennent pour découvrir votre travail."]},
            {"title": "2. Contrôler les droits", "content": "La qualité de la gestion des droits et des usages influence aussi les revenus et les validations.", "bullets": ["Gardez les infos de droits à jour.", "Vérifiez la cohérence avec les contenus publiés.", "Mettez à jour les éléments de propriété ou de monétisation nécessaires."]},
            {"title": "3. Optimiser le placement", "content": "La structure de vos visuels et contenus détermine en grande partie le potentiel d’engagement sur YouTube.", "bullets": ["Rendez les miniatures lisibles et fortes.", "Cherchez à améliorer le message de chaque vidéo.", "Utilisez les résultats pour ajuster le calendrier de publications."]}
        ],
        "related": ["/artiste/youtube-studio.html", "/revenus/calcul-royalties.html", "/artiste/oac.html", "/sortie/pochette.html"]
    },
    {
        "category": "revenus",
        "slug": "royalties-deezer",
        "title": "Royalties Deezer",
        "description": "Surveillez les revenus générés sur Deezer et utilisez les performances pour ajuster votre stratégie de présence et de développement.",
        "sections": [
            {"title": "1. Mesurer les écoutes", "content": "Deezer peut apporter un flux de revenus utile si votre audience est bien segmentée et votre présence cohérente.", "bullets": ["Comparez les morceaux selon leur progression et leur audience.", "Repérez les marchés et périodes les plus dynamiques.", "Analysez les différences avec les autres plateformes."]},
            {"title": "2. Lire votre reporting", "content": "Le reporting doit être lu comme un outil stratégique et non seulement comme un simple total.", "bullets": ["Comparez les résultats de Deezer avec ceux de Spotify et Apple Music.", "Mettez en lien les écoutes avec la communication et campagnes.", "Gardez un historique des variations pour repérer les tendances."]},
            {"title": "3. Décider de la suite", "content": "Les résultats doivent guider les décisions de publication et de promotion.", "bullets": ["Mettez en avant les morceaux qui montent.", "Renforcez les éléments de communication autour des sorties.", "Adaptez le calendrier en fonction des résultats observés."]}
        ],
        "related": ["/artiste/deezer-for-creators.html", "/revenus/calcul-royalties.html", "/revenus/royalties-spotify.html", "/artiste/spotify-analytics.html"]
    },
    {
        "category": "revenus",
        "slug": "dashboard-royalties",
        "title": "Dashboard de royalties",
        "description": "Utilisez votre dashboard de royalties comme outil de suivi pour ajuster le pilotage de vos revenus et de votre catalogue.",
        "sections": [
            {"title": "1. Lire les indicateurs", "content": "Le dashboard réunit les données utiles sur les revenus, les écoutes et la santé globale du catalogue.", "bullets": ["Suivez les revenus par période et par plateforme.", "Comparez les sorties et les morceaux sur plusieurs mois.", "Repérez les anomalies ou changements soudains."]},
            {"title": "2. Organiser le suivi", "content": "Un dashboard ne sert à rien s’il n’est pas régulièrement consulté et interprété.", "bullets": ["Mettez en place un rythme de suivi régulier.", "Tenez un historique de vos sorties et de leur performance.", "Utilisez les informations pour décider de la suite."]},
            {"title": "3. Prendre des décisions", "content": "Les chiffres doivent être lus pour guider votre action.", "bullets": ["Relancez les morceaux qui montent.", "Réduisez le temps de promotion pour les pistes qui stagnent.", "Gardez une vue claire sur les revenus et les retraits."]}
        ],
        "related": ["/revenus/recapitulatif-mensuel.html", "/argent/retraits.html", "/revenus/calcul-royalties.html", "/artiste/spotify-analytics.html"]
    },
    {
        "category": "revenus",
        "slug": "recapitulatif-mensuel",
        "title": "Récapitulatif mensuel des revenus",
        "description": "Faites le point chaque mois sur vos performances et vos revenus pour mieux piloter votre activité artistique.",
        "sections": [
            {"title": "1. Lire le récapitulatif", "content": "Le récapitulatif mensuel est le bon moment pour voir ce qui a fonctionné et ce qui doit être ajusté.", "bullets": ["Comparez le mois avec le précédent.", "Identifiez les sorties qui portent le plus de valeur.", "Regardez les plateformes qui fonctionnent le mieux pour vous."]},
            {"title": "2. Préparer les décisions", "content": "Le suivi mensuel permet de corriger les points faibles et de dupliquer les éléments qui marchent.", "bullets": ["Mettez à jour votre stratégie de promotion.", "Réduisez la charge sur les morceaux qui peinent.", "Renforcez celles qui montent et ont du potentiel."]},
            {"title": "3. Relier revenus et actions", "content": "Le dashboard doit entraîner des décisions concrètes.", "bullets": ["Gardez un historique des sorties et de leur résultat.", "Adaptez votre cadence de publication.", "Gardez un point de vue clair sur les revenus et les retraits."]}
        ],
        "related": ["/revenus/dashboard-royalties.html", "/argent/retraits.html", "/revenus/calcul-royalties.html", "/artiste/spotify-analytics.html"]
    },
    {
        "category": "sortie",
        "slug": "metadata",
        "title": "Métadonnées de sortie",
        "description": "Renseignez correctement les métadonnées pour une diffusion propre, conforme et facilement exploitable sur les plateformes.",
        "sections": [
            {"title": "1. Renseigner les informations essentielles", "content": "Les métadonnées structurent votre catalogue sur les plateformes de streaming et de distribution.", "bullets": ["Le titre, artiste, featuring et genres doivent être clairs.", "Les informations de version ou d’édition doivent être précises.", "Les données de production et de copyright doivent être fiables."]},
            {"title": "2. Vérifier les codes", "content": "Les codes d’identification sont indispensables pour sécuriser votre catalogue et les droits.", "bullets": ["Le code ISRC doit correspondre à chaque piste.", "Le code UPC est important pour les albums ou sorties regroupées.", "Les erreurs peuvent entraîner des rejets ou des conflits d’attribution."]},
            {"title": "3. Préparer la publication", "content": "La vérification finale évite les erreurs. C’est souvent le point le plus décisif avant le lancement.", "bullets": ["Contrôlez le titre, les visuels et les liens associés.", "Vérifiez les paramètres de publication, dates et équipes en charge.", "Restez cohérent entre votre dashboard, votre distribution et votre compte artiste."]}
        ],
        "related": ["/sortie/isrc-upc.html", "/sortie/creer.html", "/sortie/calendrier-sorties.html", "/artiste/spotify-for-artists.html"]
    },
    {
        "category": "sortie",
        "slug": "isrc-upc",
        "title": "ISRC et UPC",
        "description": "Comprenez l’utilité des codes d’identification pour sécuriser la publication et le suivi de vos œuvres.",
        "sections": [
            {"title": "1. Le rôle de l’ISRC", "content": "L’ISRC est un identifiant unique pour chaque enregistrement musical.", "bullets": ["Chaque piste doit avoir son propre code.", "Il aide à distinguer les versions ou master d’une même œuvre.", "Il participe au suivi des droits et des revenus."]},
            {"title": "2. Le rôle de l’UPC", "content": "L’UPC sert plutôt à identifier des sorties plus larges comme les albums ou projets groupés.", "bullets": ["Il permet de relier une sortie à un système de catalogue ou de distribution.", "C’est un élément utile pour l’organisation d’EP et albums.", "Il aide à sécuriser les données de publication."]},
            {"title": "3. Conclusion pratique", "content": "Le bon usage des codes donne de la qualité à votre organisation et à vos revenus.", "bullets": ["Gardez vos codes dans un fichier de suivi clair.", "Vérifiez-les avant chaque publication.", "Maintenez la cohérence entre vos fichiers et vos données de distribution."]}
        ],
        "related": ["/sortie/metadata.html", "/sortie/creer.html", "/sortie/copyright.html", "/technique/metadata-audio.html"]
    },
    {
        "category": "sortie",
        "slug": "calendrier-sorties",
        "title": "Calendrier de sortie",
        "description": "Planifiez vos sorties pour mieux gérer vos délais, votre promotion et votre préparation autour du lancement.",
        "sections": [
            {"title": "1. Structurer le calendrier", "content": "Un bon calendrier aide à organiser la production, les validations et la communication autour de la sortie.", "bullets": ["Définissez la date de publication de votre piste ou album.", "Préparez les dates de teaser, stories et annonces.", "Gardez de la marge pour les validations et les retouches."]},
            {"title": "2. Anticiper les demandes", "content": "Les sorties demandent un travail plus tôt que la date de publication elle-même.", "bullets": ["Rendez les visuels, fichiers et descriptions prêts à temps.", "Préparez la communication et les liens utiles.", "Tenez compte des besoins de validation pour chaque plateforme."]},
            {"title": "3. Ajuster selon les résultats", "content": "Le calendrier reste utile si vous le mettez à jour selon les données.", "bullets": ["Analysez les performances des sorties précédentes.", "Adaptez les dates ou formats de communication selon les résultats.", "Tenez compte des périodes de forte activité ou de moindre visibilité."]}
        ],
        "related": ["/sortie/creer.html", "/sortie/metadata.html", "/sortie/release-day.html", "/artiste/spotify-for-artists.html"]
    },
    {
        "category": "sortie",
        "slug": "copyright",
        "title": "Copyright et droits de publication",
        "description": "Sécurisez vos droits et assurez une bonne gestion des contributions avant la publication de votre musique.",
        "sections": [
            {"title": "1. Clarifier la propriété", "content": "Chaque sortie doit refléter les bons auteurs, producteurs et contributeurs associés à la création.", "bullets": ["Documentez les artistes et contributeurs.", "Gardez une trace des collaborations et featuring.", "Assurez-vous que les crédits correspondants aux fichiers et droits sont clairs."]},
            {"title": "2. Préparer la déclaration", "content": "Les droits doivent être validés avant que la publication ne soit conclue pour éviter les problèmes après coup.", "bullets": ["Consultez les accords de contribution et de propriété.", "Gardez les documents et fichiers utiles en ordre.", "Vérifiez les obligations liées à votre structure ou son contrat."]},
            {"title": "3. Protéger le catalogue", "content": "La rigueur sur les droits évite les conflits sur les plateformes et les demandes de validation.", "bullets": ["Ne publiez pas un projet avec des infos de droits ambiguës.", "Passez un contrôle pour chaque projet important.", "Gardez une trace des validations et informations de base."]}
        ],
        "related": ["/sortie/metadata.html", "/sortie/isrc-upc.html", "/compte/contrats.html", "/compte/permissions.html"]
    },
    {
        "category": "sortie",
        "slug": "planning-sorties",
        "title": "Planning de sortie et promotion",
        "description": "Construisez une feuille de route claire pour la promotion, les visuels et le lancement de votre musique.",
        "sections": [
            {"title": "1. Préparer la promotion", "content": "Le meilleur lancement est souvent celui qui est préparé avant la date de publication.", "bullets": ["Planifiez le message à faire passer sur les réseaux.", "Élaborez les teasers et contenus de découverte.", "Tenez compte des visuels, titres et orientations de la campagne."]},
            {"title": "2. Organiser le lancement", "content": "Le jour de la publication doit être fluide pour que les auditeurs trouvent le bon contenu et le bon message.", "bullets": ["Publiez les liens et messages au bon moment.", "Assurez-vous que tous les contenus sont bien alignés.", "Préparez la réponse à l’attention, aux commentaires et aux vues."]},
            {"title": "3. Ajuster après le lancement", "content": "Les premiers retours peuvent demander un ajustement rapide ou une cible de communication différente.", "bullets": ["Analysez les premiers jours de performance.", "Relancez les contenus qui montrent du potentiel.", "Gardez un historique des sorties et des réactions associées."]}
        ],
        "related": ["/sortie/calendrier-sorties.html", "/sortie/creer.html", "/artiste/spotify-for-artists.html", "/artiste/youtube-studio.html"]
    },
    {
        "category": "sortie",
        "slug": "prerelease",
        "title": "Pré-release et teaser",
        "description": "Mettez en place un teaser qui crée l’anticipation avant la sortie officielle et aide à générer l’intérêt.",
        "sections": [
            {"title": "1. Créer l’anticipation", "content": "Le teaser doit donner envie d’écouter la musique sans tout révéler.", "bullets": ["Montrez un extrait sur la bonne durée.", "Mettez en avant la promesse émotionnelle ou musicale du morceau.", "Gardez le visuel cohérent avec le thème et l’univers de la piste."]},
            {"title": "2. Choisir le bon format", "content": "Le bon format dépend de la cible, du message et du type de sortie.", "bullets": ["Instagram, TikTok, Reels ou Shorts sont utiles selon le format choisi.", "Choisissez le média qui porte le mieux la sensation de chaque titre.", "Gardez le message simple et forcément aligné avec la sortie."]},
            {"title": "3. Diriger vers le lancement", "content": "Le teaser doit trouver le bon équilibre entre anticipation et conversion.", "bullets": ["Ajoutez le bon lien vers votre profil ou la sortie.", "Donnez la date de publication clairement.", "Conservez la cohérence visuelle sur les réseaux."]}
        ],
        "related": ["/sortie/planning-sorties.html", "/artiste/spotify-for-artists.html", "/artiste/youtube-studio.html", "/sortie/pochette.html"]
    },
    {
        "category": "sortie",
        "slug": "release-day",
        "title": "Jour J de la sortie",
        "description": "Contrôlez le lancement de votre morceau pour éviter les erreurs et capter au mieux l’attention dans les premières heures.",
        "sections": [
            {"title": "1. Vérifier avant le lancement", "content": "Le jour J, l’importance est surtout dans le contrôle final des éléments visibles et de publication.", "bullets": ["Vérifiez le titre, artiste, visuels et liens.", "Contrôlez le statut de validation global.", "Mettez à jour les éléments de communication si besoin."]},
            {"title": "2. Animer la chaîne de diffusion", "content": "Les premiers moments après le lancement doivent viser la cohérence, la clarté et la réponse.", "bullets": ["Publiez les messages sur les réseaux et profils concernés.", "Gardez les messages simples et cohérents.", "Assurez-vous que les publics puissent trouver le lien rapidement."]},
            {"title": "3. Suivre immédiatement", "content": "Les premières heures sont souvent décisives pour la perception de la sortie.", "bullets": ["Surveillez les écoutes et interactions.", "Vérifiez les commentaires ou retours signalés.", "Réagissez vite si un élément semble bloqué ou incorrect."]}
        ],
        "related": ["/sortie/planning-sorties.html", "/sortie/statut.html", "/artiste/spotify-analytics.html", "/artiste/youtube-studio.html"]
    },
    {
        "category": "sortie",
        "slug": "plateforme-checklist",
        "title": "Checklist de sortie par plateforme",
        "description": "Vérifiez les éléments essentiels avant de lancer une sortie sur les plateformes les plus utilisées par les artistes.",
        "sections": [
            {"title": "1. Vérifier le profil et le visuel", "content": "Chaque plateforme voit votre présence de façon spécifique et demande une cohérence de présentation.", "bullets": ["Vérifiez la photo de profil, la bannière et les visuels principaux.", "Gardez une bio claire et un message cohérent.", "Assurez-vous que les liens sont actifs et lisibles."]},
            {"title": "2. Contrôler les métadonnées", "content": "Les erreurs sur les données peuvent retarder la publication ou nuire à la visibilité de la piste.", "bullets": ["Contrôlez les titres, featuring, genres et codes d’identification.", "Vérifiez les langues et données associées.", "Mettez à jour les informations clairement avant la publication."]},
            {"title": "3. Valider la sortie finale", "content": "Le dernier contrôle est un garde-fou utile contre les erreurs de diffusion.", "bullets": ["Contrôlez le statut final 24h avant la sortie si possible.", "Testez les liens et visuels sur mobile.", "Gardez une checklist pour chaque plateforme et chaque projet."]}
        ],
        "related": ["/sortie/metadata.html", "/artiste/spotify-for-artists.html", "/artiste/apple-for-artists.html", "/artiste/amazon-music-for-artists.html"]
    },
    {
        "category": "technique",
        "slug": "audio-wav",
        "title": "Fichiers WAV et qualité audio",
        "description": "Travaillez dans un format de qualité adapté pour conserver la dynamique et la précision de votre mix ou master.",
        "sections": [
            {"title": "1. Choisir le bon format", "content": "Le format audio utilisé a un impact direct sur la qualité du rendu final et son exploitabilité pour les plateformes.", "bullets": ["Le WAV est souvent utilisé comme format de référence pour la qualité.", "Il aide à préserver la dynamique du son.", "Le choix du format doit suivre les standards de diffusion."]},
            {"title": "2. Préparer le fichier", "content": "La qualité d’un fichier repose aussi sur la manière dont il est préparé avant envoi.", "bullets": ["Surveillez les niveaux de sortie, nettoyage et silence de début/fin.", "Gardez une longueur et un nommage propres.", "Vérifiez les éléments de master final avant livraison."]},
            {"title": "3. Vérifier avant livraison", "content": "Le contrôle final doit être direct et concret pour éviter les problèmes de rendu.", "bullets": ["Écoutez sur différents systèmes et écouteurs.", "Vérifiez les éventuels artefacts ou niveaux trop élevés.", "Assurez-vous que le rendu reste naturel et lisible."]}
        ],
        "related": ["/technique/mastering.html", "/technique/quality-control.html", "/sortie/creer.html", "/sortie/dolby-atmos.html"]
    },
    {
        "category": "technique",
        "slug": "mastering",
        "title": "Mastering et finition sonore",
        "description": "Le mastering finalise le son pour qu’il reste dynamique, clair et compatible avec les plateformes de streaming modernes.",
        "sections": [
            {"title": "1. Comprendre le mastering", "content": "Le mastering sert à rendre le morceau cohérent, plus fort et plus lisible sur de nombreux systèmes d’écoute.", "bullets": ["Il homogénéise le volume et la dynamique.", "Il apporte un style final de cohérence à la piste ou à l’album.", "Il aide au rendu sur téléphone, ordinateur et enceinte."]},
            {"title": "2. Éviter les erreurs courantes", "content": "Le mastering devient problématique quand la compression ou le volume sont mal maîtrisés.", "bullets": ["Évitez de sur-comprimer le signal.", "Ne cherchez pas à rendre le son trop agressif.", "Gardez un rendu lisible et naturel sur plusieurs systèmes."]},
            {"title": "3. Vérifier la compatibilité", "content": "Le rendu final doit être prêt pour la distribution et le streaming.", "bullets": ["Contrôlez le volume moyen et les pics.", "Écoutez sur plusieurs appareils et casques.", "Vérifiez que le rendu reste émotionnel et propre."]}
        ],
        "related": ["/technique/audio-wav.html", "/technique/quality-control.html", "/sortie/adm.html", "/sortie/dolby-atmos.html"]
    },
    {
        "category": "technique",
        "slug": "cover-standards",
        "title": "Standards des pochettes et visuels",
        "description": "Respectez les formats et les bonnes pratiques visuelles pour une image claire et compatible avec les plateformes.",
        "sections": [
            {"title": "1. Respecter le format", "content": "Les plateformes attendent souvent une couverture claire, lisible et cohérente avec l’aspect mobile.", "bullets": ["Vérifiez les dimensions et recommandations avant publication.", "Évitez du texte ou des éléments trop petits.", "Gardez une composition simple et lisible à petite taille."]},
            {"title": "2. Optimiser la composition", "content": "Une bonne pochette facilite la reconnaissance de votre musique et sa mémorisation.", "bullets": ["Choisissez une hiérarchie visuelle claire.", "Contrôlez l’équilibre entre texte, image et espace.", "Assurez-vous que le nom de l’artiste ressort bien."]},
            {"title": "3. Vérifier la compatibilité", "content": "Avant de livrer à une plateforme, il faut voir l’image sur plusieurs écrans.", "bullets": ["Testez sur mobile et sur ordinateur.", "Vérifiez les éléments trop fins ou trop denses.", "Contrôlez que la couverture reste lisible dans les petits formats."]}
        ],
        "related": ["/sortie/pochette.html", "/sortie/ma.html", "/artiste/spotify-artist-profile.html", "/artiste/apple-music-release.html"]
    },
    {
        "category": "technique",
        "slug": "motion-art",
        "title": "Motion Art et visuels animés",
        "description": "Créez des visuels animés pour renforcer l’impact visuel de votre musique et de votre image de marque.",
        "sections": [
            {"title": "1. Définir l’objectif visuel", "content": "Le Motion Art doit renforcer l’univers artistique et donner plus de force à votre sortie.", "bullets": ["Le mouvement doit soutenir le thème et ne pas le casser.", "Conservez une cohérence avec votre univers visuel.", "Le visuel doit rester lisible sans son."]},
            {"title": "2. Choisir les bonnes dimensions", "content": "Les visuels animés doivent être préparés avec les bons formats et propres à la diffusion.", "bullets": ["Vérifiez les dimensions recommandées selon les plateformes.", "Laissez une marge autour pour éviter les coupures.", "Testez sur mobile et sur navigateur."]},
            {"title": "3. Vérifier la qualité de sortie", "content": "La qualité visuelle est essentielle pour transmettre un message professionnel.", "bullets": ["Contrôlez la fluidité et la luminosité.", "Vérifiez que les textes restent lisibles.", "Mettez en place un rendu propre et homogène."]}
        ],
        "related": ["/sortie/ma.html", "/technique/cover-standards.html", "/artiste/apple-music-release.html", "/sortie/planning-sorties.html"]
    },
    {
        "category": "technique",
        "slug": "quality-control",
        "title": "Contrôle qualité avant livraison",
        "description": "Passez un contrôle final avant chaque sortie pour limiter les erreurs techniques et de diffusion.",
        "sections": [
            {"title": "1. Vérifier le son", "content": "Le contrôle qualité sonore doit couvrir les niveaux, le rendu et la cohérence globale du projet.", "bullets": ["Écoutez sur plusieurs systèmes et appareils.", "Vérifiez les niveaux et la clarté générale.", "Contrôlez les éventuels artefacts de mastering."]},
            {"title": "2. Vérifier les fichiers", "content": "Le fichier final doit être propre et exploitable sans confusion ni erreur de nomination.", "bullets": ["Vérifiez les fichiers, la duration et le nommage.", "Contrôlez qu’aucun élément de livraison n’ait été oublié.", "Assurez-vous que la version soit bien finale."]},
            {"title": "3. Préparer la feuille de route", "content": "Le contrôle qualité ne doit pas être seulement audio, il doit aussi inclure les visuels et les données.", "bullets": ["Contrôlez le rendu visuel, les textes et les liens.", "Vérifiez le statut de la sortie sur les outils de livraison.", "Gardez une checklist pour les prochaines sorties."]}
        ],
        "related": ["/technique/audio-wav.html", "/technique/mastering.html", "/sortie/statut.html", "/sortie/metadata.html"]
    },
    {
        "category": "technique",
        "slug": "metadata-audio",
        "title": "Métadonnées audio et identification",
        "description": "Gérez correctement les métadonnées audio pour garder des fichiers propres, identifiables et exploitables sur les plateformes.",
        "sections": [
            {"title": "1. Renseigner le fichier correctement", "content": "Les métadonnées de la piste sont souvent sous-estimées et pourtant très importantes pour la crédibilité d’une livraison.", "bullets": ["Le titre, l’artiste et le genre doivent être bien renseignés.", "Les crédits et description d’édition doivent être cohérents.", "Les données doivent rester alignées avec votre distribution."]},
            {"title": "2. Vérifier les identifiants", "content": "Les plateformes utilisent ces informations pour identifier et répartir les contenus de votre catalogue.", "bullets": ["Vérifiez les codes ISRC et UPC.", "Confirmez les credits et toutes les variantes de titre.", "Assurez-vous que les données de publication soient en adéquation avec le travail créé."]},
            {"title": "3. Préparer les livraisons", "content": "La propreté des données donne de l’ordre et de la qualité à la diffusion.", "bullets": ["Conservez un fichier de référence pour chaque projet.", "Renseignez toutes les données avant validation.", "Mettez à jour chaque information lorsque le projet évolue."]}
        ],
        "related": ["/sortie/metadata.html", "/sortie/isrc-upc.html", "/technique/quality-control.html", "/sortie/creer.html"]
    },
    {
        "category": "technique",
        "slug": "streaming-quality",
        "title": "Qualité de streaming et compatibilité",
        "description": "Optimisez le rendu de vos pistes pour qu’elles offrent une expérience plus nette sur les plateformes de streaming.",
        "sections": [
            {"title": "1. Connaître la qualité réelle du streaming", "content": "Les plateformes compressent le signal, mais un master bien préparé garde un rendu plus net et plus plaisant à écouter.", "bullets": ["Le mastering doit être pensé pour le streaming.", "Les niveaux doivent rester propres et naturels.", "Le rendu doit être agréable sur mobile et sur casque."]},
            {"title": "2. Éviter les erreurs de rendu", "content": "Le rendu peut se dégrader à cause de détails simples et très fréquents.", "bullets": ["Vérifiez les niveaux trop faibles ou trop forts.", "Contrôlez les artefacts et le bruit.", "Écoutez sur plusieurs appareils pour valider le rendu final."]},
            {"title": "3. Préparer la prochaine livraison", "content": "Le bon rendu est une compétence qui se perfectionne à chaque sortie.", "bullets": ["Gardez des réglages de référence.", "Comparez les résultats obtenus sur les multiples sorties.", "Ajustez le travail selon la qualité constatée."]}
        ],
        "related": ["/technique/mastering.html", "/technique/audio-wav.html", "/sortie/adm.html", "/sortie/dolby-atmos.html"]
    },
    {
        "category": "technique",
        "slug": "audio-format-check",
        "title": "Vérifier les formats audio avant publication",
        "description": "Passez un dernier contrôle sur les formats audio et leur compatibilité avant la publication de votre musique.",
        "sections": [
            {"title": "1. Tester le fichier final", "content": "Le test final aide à éviter les erreurs sur le format, les tailles et le rendu final.", "bullets": ["Contrôlez le nommage et la durée du fichier.", "Vérifiez les éventuelles versions de travail ou doublons.", "Écoutez le master final sur différents appareils."]},
            {"title": "2. Vérifier les fichiers annexes", "content": "Une bonne livraison ne se limite pas au son. Les visuels et données annexes doivent aussi être prêts.", "bullets": ["Vérifiez les visuels, textes et fichiers de référence.", "Conservez le bon ordre de livraison.", "Supprimez les éléments inutiles ou doublons."]},
            {"title": "3. Préparer le suivi", "content": "Le meilleur contrôle ressemble à un travail de qualité récurrent, pas à une étape isolée.", "bullets": ["Gardez un historique de vos paramètres et tests.", "Notez les erreurs à éviter pour les prochaines sorties.", "Utilisez les retours de chaque projet pour améliorer votre workflow."]}
        ],
        "related": ["/technique/quality-control.html", "/technique/audio-wav.html", "/sortie/creer.html", "/sortie/statut.html"]
    }
]


def article_html(entry):
    section_html = "".join(
        f'''
        <h2>{section["title"]}</h2>
        <p>{section["content"]}</p>
        <ul>{"".join(f"<li>{item}</li>" for item in section["bullets"])}</ul>
        '''
        for section in entry["sections"]
    )
    related_html = "".join(
        f'<li><a href="{href}" class="article">{href.split("/")[-1].replace(".html", "").replace("-", " ").title()}</a></li>'
        for href in entry["related"]
    )
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="{entry['description']}">
    <meta name="theme-color" content="#FC8FB0">
    <link rel="stylesheet" href="/assets/css/style.css">
    <link rel="stylesheet" href="/assets/css/articles.css">
    <script src="/assets/js/cursor.js" defer></script>
    <title>{entry['title']} | Support Morgann Music CP</title>
</head>
<body>
    <div id="navbar"></div>
    <script type="module" src="/assets/navbar/navbar.js" defer></script>

    <main class="article-page-container">
        <nav class="article-nav-buttons">
            <a href="/index.html" class="article-btn-nav">Accueil</a>
            <a href="/{entry['category']}/index.html" class="article-btn-nav">{entry['category'].capitalize()}</a>
        </nav>

        <h1>{entry['title']}</h1>
        <p>{entry['description']}</p>
        {section_html}

        <h2>Articles liés</h2>
        <ul>
            {related_html}
        </ul>
    </main>

    <div id="footer"></div>
</body>
</html>
'''

# Create category landing pages if missing
category_pages = {
    "artiste": "Artiste & plateformes",
    "argent": "Argent & paiements",
    "compte": "Compte & accès",
    "revenus": "Revenus & royalties",
    "sortie": "Sorties & publication",
    "technique": "Technique & qualité audio"
}

for category, label in category_pages.items():
    category_dir = root / category
    category_dir.mkdir(exist_ok=True)
    index_path = category_dir / "index.html"
    if not index_path.exists():
        cards = "".join(
            f'''<div class="article-card" data-title="{item['title'].lower()} {item['description'].lower()}">
                <div class="article-icon-wrapper" style="width:50px;height:50px;background:#f3f4f6;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:15px;">
                    <img src="/assets/img/articles/icones/creer.png" alt="{item['title']}" style="width:100%;height:100%;object-fit:contain;">
                </div>
                <h3>{item['title']}</h3>
                <p>{item['description']}</p>
                <a href="/{category}/{item['slug']}.html" class="article-btn">Lire l'article</a>
            </div>''' for item in articles if item['category'] == category
        )
        index_html = f'''<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="{label} — guides et articles sur Morgann Music CP.">
    <meta name="theme-color" content="#FC8FB0">
    <link rel="stylesheet" href="/assets/css/style.css">
    <link rel="stylesheet" href="/assets/css/articles.css">
    <script src="/assets/js/cursor.js" defer></script>
    <title>{label} | Support Morgann Music CP</title>
</head>
<body>
    <div id="navbar"></div>
    <script type="module" src="/assets/navbar/navbar.js" defer></script>

    <main class="article-page-container">
        <nav class="article-nav-buttons">
            <a href="/index.html" class="article-btn-nav">Accueil</a>
        </nav>

        <h1>{label}</h1>
        <p>Retrouvez ici les guides les plus utiles pour mieux gérer votre activité, vos sorties, vos revenus, votre compte et votre présence artistique.</p>
        <div class="articles-container" style="display:grid;grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:20px; margin-top:30px;">
            {cards}
        </div>
    </main>
</body>
</html>
'''
        index_path.write_text(index_html, encoding='utf-8')

# Create fresh article pages
for entry in articles:
    page_path = root / entry["category"] / f"{entry['slug']}.html"
    page_path.write_text(article_html(entry), encoding='utf-8')

# Add artist link to root home page if missing
root_index = root / "index.html"
text = root_index.read_text(encoding='utf-8')
if 'href="/artiste/index.html"' not in text:
    old = '<a href="/sortie/index.html" class="category-chip">Sorties</a>\n                    <a href="/argent/index.html" class="category-chip">Argent</a>\n                    <a href="/revenus/index.html" class="category-chip">Revenus</a>\n                    <a href="/compte/index.html" class="category-chip">Compte</a>\n                    <a href="/technique/index.html" class="category-chip">Technique</a>'
    new = '<a href="/artiste/index.html" class="category-chip">Artiste</a>\n                    <a href="/sortie/index.html" class="category-chip">Sorties</a>\n                    <a href="/argent/index.html" class="category-chip">Argent</a>\n                    <a href="/revenus/index.html" class="category-chip">Revenus</a>\n                    <a href="/compte/index.html" class="category-chip">Compte</a>\n                    <a href="/technique/index.html" class="category-chip">Technique</a>'
    if old in text:
        text = text.replace(old, new)
    else:
        text = text.replace('/compte/index.html" class="category-chip">Compte</a>', '/artiste/index.html" class="category-chip">Artiste</a>\n                    <a href="/compte/index.html" class="category-chip">Compte</a>')
    root_index.write_text(text, encoding='utf-8')

# Ensure account and sortie category pages include a link to the artist folder as a card
for path in [root / "sortie" / "index.html", root / "compte" / "index.html", root / "argent" / "index.html", root / "revenus" / "index.html", root / "technique" / "index.html"]:
    if path.exists():
        s = path.read_text(encoding='utf-8')
        if 'href="/artiste/index.html"' not in s:
            needle = '<a href="/index.html" class="article-btn-nav">Accueil</a>'
            if needle in s:
                s = s.replace(needle, needle + '\n            <a href="/artiste/index.html" class="article-btn-nav">Artiste</a>')
            path.write_text(s, encoding='utf-8')

print(f"Support articles generated: {len(articles)} pages in {root}")
