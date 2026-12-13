$root = 'm:\MMP\MMCP Support'

$articles = @(
    @{ category='artiste'; slug='spotify-for-artists'; title='Spotify for Artists'; description='Créez, optimisez et sécurisez votre présence artistique sur Spotify.'; sections=@(
        @{ title='1. Comprendre l’outil'; text='Spotify for Artists sert de centre de pilotage pour votre présence musicale sur Spotify.'; bullets=@('Vérifiez votre profil, vos sorties et vos indicateurs.', 'Renseignez correctement votre bio, visuels et liens.', 'Suivez les performances pour ajuster votre stratégie.') },
        @{ title='2. Préparer votre profil'; text='Un profil artiste lisible donne plus de crédibilité à votre musique.'; bullets=@('Ajoutez une photo claire et une bannière cohérente.', 'Renseignez vos réseaux, boutique ou site.', 'Gardez votre bio alignée avec votre univers.') },
        @{ title='3. Analyser les performances'; text='Les données permettent d’évoluer en fonction de ce qui fonctionne.'; bullets=@('Surveillez les écoutes par piste et par pays.', 'Comparez les sorties les plus récentes.', 'Adaptez votre communication selon les résultats.') }
    ); related=@('/artiste/spotify-artist-profile.html','/artiste/spotify-analytics.html','/artiste/apple-for-artists.html','/revenus/royalties-spotify.html') },
    @{ category='artiste'; slug='spotify-artist-profile'; title='Profil artiste Spotify'; description='Un profil artiste clair aide les fans à vous découvrir et à rester connectés.'; sections=@(
        @{ title='1. Rendre le profil visible'; text='Votre profil doit être lisible et immédiatement compréhensible sur mobile.'; bullets=@('Utilisez une photo nette et une bannière cohérente.', 'Rédigez une bio courte et forte.', 'Mettez les liens utiles en priorité.') },
        @{ title='2. Construire la crédibilité'; text='La présence doit inspirer confiance.'; bullets=@('Ajoutez les réseaux importants et votre site.', 'Actualisez vos visuels régulièrement.', 'Gardez une image cohérente avec la musique.') },
        @{ title='3. Maintenir le profil vivant'; text='Votre profil doit évoluer avec vos projets.'; bullets=@('Ajoutez vos dernières sorties.', 'Mettez à jour les visuels si votre image change.', 'Gardez vos informations pro-pres.') }
    ); related=@('/artiste/spotify-for-artists.html','/artiste/artist-verification.html','/artiste/apple-for-artists.html','/sortie/metadata.html') },
    @{ category='artiste'; slug='spotify-analytics'; title='Analyser vos performances Spotify'; description='Les données de Spotify for Artists aident à mieux déployer votre stratégie.'; sections=@(
        @{ title='1. Lire les chiffres'; text='Les chiffres servent à mieux comprendre le comportement de votre audience.'; bullets=@('Surveillez les streams, saves et listeners.', 'Comparez les données par pays ou région.', 'Le calendrier de sortie reste un facteur clé.') },
        @{ title='2. Détecter les tendances'; text='Les performances peuvent révéler les morceaux à relancer.'; bullets=@('Repérez les sorties qui font un bond de croissance.', 'Comparez performances de pistes récentes.', 'Conservez une lecture sur plusieurs semaines.') },
        @{ title='3. Ajuster votre plan'; text='Une stratégie musicale doit s’appuyer sur les relevés de performance.'; bullets=@('Relancez les morceaux qui montent.', 'Adaptez votre communication locale.', 'Utilisez les résultats pour le prochain projet.') }
    ); related=@('/artiste/spotify-for-artists.html','/artiste/youtube-studio.html','/revenus/dashboard-royalties.html','/artiste/spotify-artist-profile.html') },
    @{ category='artiste'; slug='apple-for-artists'; title='Apple for Artists'; description='Apple for Artists permet de suivre votre présence sur Apple Music et d’ajuster votre plan de communication.'; sections=@(
        @{ title='1. Vérifier votre présence'; text='Apple Music est un canal fort pour la qualité et la crédibilité de votre image.'; bullets=@('Vérifiez votre identité visuelle.', 'Renseignez vos contenus et liens utiles.', 'Gardez votre profil lisible et nettoyé.') },
        @{ title='2. Suivre les performances'; text='Les indices de performance sont utiles pour orienter les décisions.'; bullets=@('Analysez les écoutes globales et régionales.', 'Comparez les sorties sur différentes périodes.', 'Repérez les morceaux qui captent l’attention.') },
        @{ title='3. Connecter la musique et la stratégie'; text='Apple Music voit votre image et votre stratégie comme un ensemble cohérent.'; bullets=@('Gardez une identité visuelle forte.', 'Développez une communication plus claire.', 'Alignez vos sorties sur votre univers musical.') }
    ); related=@('/artiste/apple-music-release.html','/artiste/amazon-music-for-artists.html','/artiste/spotify-for-artists.html','/revenus/royalties-apple.html') },
    @{ category='artiste'; slug='apple-music-release'; title='Préparer une sortie Apple Music'; description='Préparez vos fichiers, visuels et métadonnées pour une publication propre sur Apple Music.'; sections=@(
        @{ title='1. Vérifier les fichiers'; text='La qualité de la livraison influence directement la publication.'; bullets=@('Contrôlez votre master final.', 'Vérifiez la durée et le bon nommage.', 'Assurez-vous que le rendu est propre et lisible.') },
        @{ title='2. Contrôler les données'; text='Les métadonnées doivent être précises.'; bullets=@('Vérifiez le titre, artiste, featuring, genre.', 'Contrôlez les codes de référence.', 'Confirmes toutes les informations de sortie.') },
        @{ title='3. Organiser le lancement'; text='Les visuels et la communication doivent être préparés à l’avance.'; bullets=@('Mettez en place la campagne de teaser.', 'Alignez réseaux et visuels.', 'Préparez la communication évidente pour le jour J.') }
    ); related=@('/artiste/apple-for-artists.html','/sortie/metadata.html','/sortie/creer.html','/sortie/pochette.html') },
    @{ category='artiste'; slug='amazon-music-for-artists'; title='Amazon Music for Artists'; description='Amazon Music peut devenir un canal important pour votre audience connectée.'; sections=@(
        @{ title='1. Comprendre le canal'; text='Amazon Music regroupe des auditeurs différents qui consomment la musique dans des contextes variés.'; bullets=@('Gardez une image lisible sur mobile.', 'Travaillez l’alignement entre vos plateformes.', 'Contrôlez vos visuels et vos liens.') },
        @{ title='2. Protéger votre présence'; text='Une présence solide demande des données propres et une image cohérente.'; bullets=@('Vérifiez vos titres et credits.', 'Contrôlez les données en amont de la sortie.', 'Mettez à jour votre profil régulièrement.') },
        @{ title='3. Exploiter les performances'; text='Les chiffres doivent guider votre stratégie de promotion.'; bullets=@('Comparez les performances par région.', 'Observez les écarts entre plateformes.', 'Ajustez vos visuels et votre message.') }
    ); related=@('/artiste/apple-for-artists.html','/artiste/spotify-for-artists.html','/revenus/royalties-amazon.html','/sortie/calendrier-sorties.html') },
    @{ category='artiste'; slug='youtube-studio'; title='YouTube Studio'; description='Gérez votre chaîne, vos vidéos et vos performances avec YouTube Studio.'; sections=@(
        @{ title='1. Accéder au tableau de bord'; text='YouTube Studio centralise les éléments-clés de votre présence visuelle et musicale.'; bullets=@('Vérifiez les vidéos et descriptions.', 'Surveillez vos vues et sources de trafic.', 'Gardez la chaîne cohérente avec votre image.') },
        @{ title='2. Optimiser les contenus'; text='Le contenu visuel reste un moteur important de découverte.'; bullets=@('Ajoutez des miniatures lisibles.', 'Améliorez vos descriptions.', 'Utilisez des teasers ou shorts de manière ciblée.') },
        @{ title='3. Suivre les résultats'; text='Le tableau de bord permet de mesurer l’impact réel de vos contenus.'; bullets=@('Analysez les vues et minutes regardées.', 'Comparez les contenus qui captent le plus.', 'Ajustez votre plan de publication selon ces signes.') }
    ); related=@('/artiste/deezer-for-creators.html','/artiste/artist-verification.html','/revenus/royalties-youtube.html','/artiste/oac.html') },
    @{ category='artiste'; slug='deezer-for-creators'; title='Deezer for Creators'; description='Deezer for Creators vous aide à construire et suivre votre présence sur Deezer.'; sections=@(
        @{ title='1. Renseigner votre identité'; text='La présence sur Deezer doit être claire et cohérente avec votre univers.'; bullets=@('Vérifiez le nom et les visuels.', 'Ajoutez vos liens sociaux et votre site.', 'Gardez une esthétique alignée sur les autres plateformes.') },
        @{ title='2. Lire les performances'; text='Les écoutes doivent être lues comme des signaux utiles.'; bullets=@('Comparez vos titres et régions.', 'Repérez les pistes qui progressent.', 'Utilisez ces éléments pour votre promotion.') },
        @{ title='3. Construire un parcours cohérent'; text='La stratégie doit être liée à la présence artistique globale.'; bullets=@('Travaillez votre image et votre communication.', 'TenezCompte de votre audience.', 'Alignez vos sorties et vos visuels.') }
    ); related=@('/artiste/youtube-studio.html','/artiste/spotify-for-artists.html','/revenus/royalties-deezer.html','/artiste/artist-verification.html') },
    @{ category='artiste'; slug='artist-verification'; title='Vérification de votre profil artiste'; description='Validez votre identité artistique pour sécuriser votre présence et votre image.'; sections=@(
        @{ title='1. Contrôler les infos'; text='Une vérification régulière évite les erreurs de profils ou de droits.'; bullets=@('Vérifiez votre nom, bio et liens.', 'Contrôlez les profils sociaux.', 'Mettez à jour votre parcours si nécessaire.') },
        @{ title='2. Sécuriser l’accès'; text='Un compte fiable est la base d’une activité stable.'; bullets=@('Gardez un mot de passe fort.', 'Utilisez une adresse mail de secours.', 'Vérifiez les accès partagés.') },
        @{ title='3. Préparer les prochaines étapes'; text='Votre image publique doit rester propre et professionnelle.'; bullets=@('Gardez une trace des mises à jour.', 'Restez réactif aux demandes de validation.', 'Assurez-vous que la présence artistique reste propre.') }
    ); related=@('/artiste/spotify-artist-profile.html','/compte/identite-verification.html','/compte/connexion-securite.html','/artiste/youtube-studio.html') },
    @{ category='compte'; slug='connexion-securite'; title='Connexion et sécurité du compte'; description='Protégez votre accès et réduisez les risques de blocage ou d’erreur de connexion.'; sections=@(
        @{ title='1. Sécuriser le compte'; text='La sécurité du compte doit être prise au sérieux dès le début.'; bullets=@('Utilisez un mot de passe unique.', 'Activez, si disponible, la validation supplémentaire.', 'Surveillez vos sessions et appareils connectés.') },
        @{ title='2. Résoudre un souci de connexion'; text='Les problèmes de connexion viennent souvent d’erreurs de saisie ou d’un appareil non à jour.'; bullets=@('Vérifiez votre email et mot de passe.', 'Essayez un autre navigateur ou navigation privée.', 'Supprimez les anciens accès inutiles.') },
        @{ title='3. Préparer un accès de secours'; text='Un bon plan de secours évite les interruptions de travail.'; bullets=@('Gardez une adresse mail secondaire.', 'Stockez les mots de passe avec un gestionnaire.', 'Préparez votre procédure de récupération.') }
    ); related=@('/compte/profil-artiste.html','/compte/identite-verification.html','/artiste/artist-verification.html','/compte/support-demande.html') },
    @{ category='compte'; slug='profil-artiste'; title='Compléter votre profil artiste'; description='Un profil bien renseigné inspire confiance et aide les auditeurs à mieux comprendre votre identité.'; sections=@(
        @{ title='1. Les infos essentielles'; text='Le profil artiste centralise votre identité, votre message et vos liens clés.'; bullets=@('Ajoutez votre bio, visuels et liens.', 'Contrôlez les informations de base.', 'Mettez à jour votre profil régulièrement.') },
        @{ title='2. Les liens utiles'; text='Les liens doivent orienter vers l’essentiel.'; bullets=@('Mettez votre site, réseaux et contenus principaux.', 'Testez les liens avant chaque sortie.', 'Gardez des liens actifs et lisibles.') },
        @{ title='3. Évolution du profil'; text='Votre profil doit suivre votre activité.'; bullets=@('Mettez à jour votre bio avant chaque gros projet.', 'Gardez des visuels cohérents sur toutes plateformes.', 'Ne laissez jamais un profil incomplet.') }
    ); related=@('/compte/connexion-securite.html','/artiste/spotify-artist-profile.html','/artiste/apple-for-artists.html','/compte/label-gestion.html') },
    @{ category='compte'; slug='identite-verification'; title='Vérification d’identité'; description='Vérifiez les informations de votre compte pour sécuriser les paiements et la conformité.'; sections=@(
        @{ title='1. Pourquoi c’est important'; text='La vérification d’identité protège votre compte et votre activité.'; bullets=@('Contrôlez l’identité déclarée.', 'Vérifiez les données bancaires.', 'Éliminez les doublons de compte ou de nom.') },
        @{ title='2. Préparer les documents'; text='Les documents doivent être organisés pour gagner du temps.'; bullets=@('Gardez les justificatifs nécessaires.', 'Mettez à jour les informations de facturation.', 'Conservez une trace des changements.') },
        @{ title='3. Éviter les blocages'; text='Les erreurs de vérification peuvent retarder les validations et les retraits.'; bullets=@('Contrôlez chaque donnée avant validation.', 'Répondez vite aux demandes complémentaires.', 'Ne laissez pas des infos obsolètes dans le compte.') }
    ); related=@('/compte/connexion-securite.html','/compte/donnees-personnelles.html','/argent/retraits.html','/artiste/artist-verification.html') },
    @{ category='compte'; slug='donnees-personnelles'; title='Données personnelles et droits'; description='Gérez vos renseignements de compte pour sécuriser les paiements et les demandes de support.'; sections=@(
        @{ title='1. Renseigner les bonnes données'; text='Les informations du compte doivent être à jour et cohérentes.'; bullets=@('Vérifiez l’email principal.', 'Mettez à jour votre téléphone et coordonnées.', 'Contrôlez votre adresse de facturation.') },
        @{ title='2. Modifier les infos'; text='Tout changement important doit être bien suivi.'; bullets=@('Mettez les nouvelles infos à jour sans attendre.', 'Contrôlez la cohérence avec votre structure.', 'Gardez la trace des modifications.') },
        @{ title='3. Protéger vos données'; text='Ces informations peuvent impacter votre activité.'; bullets=@('Supprimez les données obsolètes.', 'Gardez un historique des changements.', 'Soyez vigilant avec compte artist et facturation.') }
    ); related=@('/compte/profil-artiste.html','/argent/retraits.html','/argent/factures.html','/compte/support-demande.html') },
    @{ category='compte'; slug='permissions'; title='Permissions et accès du compte'; description='Définissez les bons accès pour sécuriser vos sorties, revenus et données.'; sections=@(
        @{ title='1. Définir les rôles'; text='Les droits doivent être clairs selon les responsabilités.'; bullets=@('Décidez qui voit les revenus et qui valide les sorties.', 'Gardez les accès adaptés aux tâches.', 'Révisez les droits si votre équipe change.') },
        @{ title='2. Éviter les erreurs'; text='De mauvais accès peuvent créer des blocages et des risques.'; bullets=@('Ne donnez pas trop de droits inutiles.', 'Retirez les accès inactifs.', 'Vérifiez régulièrement la liste des collaborateurs.') },
        @{ title='3. Documenter les responsabilités'; text='Le bon fonctionnement passe par la clarté des rôles.'; bullets=@('Renseignez les responsabilités de chaque personne.', 'Notez qui valide les sorties importantes.', 'Gardez un système de gestion clair.') }
    ); related=@('/compte/connexion-securite.html','/compte/label-gestion.html','/sortie/creer.html','/compte/support-demande.html') },
    @{ category='compte'; slug='notifications'; title='Notifications et alertes'; description='Configurez les alertes utiles pour ne pas passer à côté d’un changement important.'; sections=@(
        @{ title='1. Choisir les signaux'; text='Les notifications permettent de rester informé et prêt à agir.'; bullets=@('Activez les alertes de validation et de paiement.', 'Suivez les changements de compte et sorties.', 'Adaptez les alertes à votre activité.') },
        @{ title='2. Gérer le bruit'; text='Trop d’alertes peuvent être perturbantes.'; bullets=@('Gardez les alertes essentielles.', 'Réduisez les notifications inutiles.', 'Classez les messages par priorité.') },
        @{ title='3. Réagir vite'; text='Les bonnes alertes évitent les retards sur un paiement ou une sortie.'; bullets=@('Répondez rapidement aux validations.', 'Contrôlez les messages de support.', 'Surveillez les retraits et paiements importants.') }
    ); related=@('/compte/connexion-securite.html','/sortie/statut.html','/argent/retraits.html','/compte/support-demande.html') },
    @{ category='compte'; slug='label-gestion'; title='Gérer un label ou une structure'; description='Organisez la gestion d’un label ou d’une structure pour sécuriser vos projets.'; sections=@(
        @{ title='1. Clarifier la structure'; text='Une structure claire évite les erreurs de gestion et de roles.'; bullets=@('Définissez les responsabilités.', 'Documentez les rôles des collaborateurs.', 'Gardez la propriété des catalogues lisible.') },
        @{ title='2. Centraliser les données'; text='Les données doivent être propres et bien classées.'; bullets=@('Rassemblez les profils artistiques.', 'Supprimez les doublons.', 'Gardez les visuels et liens cohérents.') },
        @{ title='3. Préparer les sorties'; text='Le bon fonctionnement repose sur un planning clair.'; bullets=@('Centralisez les dates de publication.', 'Définissez qui valide chaque sortie.', 'Mettez à jour les visuels et données avant publication.') }
    ); related=@('/compte/profil-artiste.html','/sortie/creer.html','/compte/permissions.html','/compte/support-demande.html') },
    @{ category='compte'; slug='support-demande'; title='Faire une demande de support'; description='Posez une demande claire et complète pour accélérer les réponses.'; sections=@(
        @{ title='1. Préparer votre demande'; text='Le support répond mieux à une demande structurée.'; bullets=@('Décrivez le problème avec précision.', 'Indiquez le compte, piste et projet.', 'Donnez la date ou message d’erreur.') },
        @{ title='2. Ajouter les bons éléments'; text='Les bons éléments de contexte aident le support.'; bullets=@('Ajoutez une capture d’écran.', 'Précisez la plateforme concernée.', 'Expliquez si le souci est avant ou après la sortie.') },
        @{ title='3. Suivre la demande'; text='Le suivi évite les retards et les oublis.'; bullets=@('Conservez la confirmation de réception.', 'Répondez vite aux demandes de complément.', 'Notez les éléments utiles pour l’avenir.') }
    ); related=@('/compte/connexion-securite.html','/sortie/statut.html','/argent/retraits.html','/sortie/creer.html') },
    @{ category='argent'; slug='retraits'; title='Comment faire des retraits'; description='Réalisez un retrait proprement en vérifiant les seuils et les bonnes informations.'; sections=@(
        @{ title='1. Vérifier les revenus'; text='Avant le retrait, il faut s’assurer que le solde est disponible et valide.'; bullets=@('Vérifiez le solde disponible.', 'Contrôlez le seuil minimum requis.', 'Assurez-vous que les informations du compte sont complètes.') },
        @{ title='2. Choisir le bon mode'; text='Le retrait dépend du mode de paiement disponible.'; bullets=@('Choisissez la méthode active.', 'Contrôlez le pays et la méthode de paiement.', 'Vérifiez la cohérence des détails bancaires.') },
        @{ title='3. Suivre le traitement'; text='Le retrait suit un processus de validation avant exécution.'; bullets=@('Surveillez vos notifications.', 'Vérifiez la date d’exécution estimée.', 'Répondez rapidement à toute demande complémentaire.') }
    ); related=@('/argent/retraits-methodes.html','/argent/retraits-seuils.html','/argent/retraits-taxes.html','/revenus/dashboard-royalties.html') },
    @{ category='argent'; slug='retraits-methodes'; title='Modes de retrait disponibles'; description='Choisissez la bonne méthode pour recevoir vos revenus dans les meilleurs délais.'; sections=@(
        @{ title='1. Identifier les méthodes'; text='Les options peuvent varier selon le pays et le type de compte.'; bullets=@('Vérifiez les méthodes actives.', 'Confirmez la compatibilité du pays.', 'Mettez à jour les détails si besoin.') },
        @{ title='2. Évaluer les délais'; text='Le traitement dépend du mode choisi.'; bullets=@('Certains modes sont plus rapides.', 'Les délais peuvent varier selon le service bancaire.', 'Les week-ends influencent parfois la date.') },
        @{ title='3. Prévenir les erreurs'; text='Une méthode mal renseignée peut retarder le traitement.'; bullets=@('Contrôlez les informations avant le retrait.', 'N’allez pas modifier la méthode en dernière minute.', 'Gardez un historique des méthodes activées.') }
    ); related=@('/argent/retraits.html','/argent/verification-paiement.html','/compte/donnees-personnelles.html','/argent/factures.html') },
    @{ category='argent'; slug='retraits-seuils'; title='Seuils de retrait et délais'; description='Comprenez le montant minimum pour demander un retrait et les temps de traitement.'; sections=@(
        @{ title='1. Déterminer le seuil minimum'; text='La majorité des systèmes appliquent un seuil minimum avant retrait.'; bullets=@('Vérifiez le montant minimum dans votre espace.', 'Le seuil peut dépendre de la méthode choisie.', 'Le solde affiché doit correspondre à un montant validé.') },
        @{ title='2. Lire les délais'; text='Les demandes peuvent être traitées dans des délais variables.'; bullets=@('Les périodes de reporting peuvent ralentir.', 'Les week-ends et jours fériés peuvent retarder.', 'Une vérification supplémentaire peut être demandée.') },
        @{ title='3. Planifier vos revenus'; text='Une bonne compréhension aide à gérer la trésorerie.'; bullets=@('Anticipez les moments de seuil.', 'Suivez le solde disponible régulièrement.', 'Restez proactif avant chaque retrait.') }
    ); related=@('/argent/retraits.html','/revenus/recapitulatif-mensuel.html','/revenus/dashboard-royalties.html','/argent/retraits-taxes.html') },
    @{ category='argent'; slug='retraits-taxes'; title='Taxes et fiscalité des retraits'; description='Comprenez les règles fiscales qui peuvent s’appliquer à vos revenus et retraits.'; sections=@(
        @{ title='1. Vérifier la règle applicable'; text='Les revenus peuvent être soumis à des obligations selon le pays et votre statut.'; bullets=@('Conservez vos documents fiscaux.', 'Vérifiez les règles de déclaration.', 'Restez conforme à votre structure.') },
        @{ title='2. Contrôler le montant reçu'; text='Le montant net peut différer du montant brut.'; bullets=@('Comparez le solde affiché et le retrait final.', 'Contrôlez les frais éventuels.', 'Gardez un historique clair pour vos justificatifs.') },
        @{ title='3. Organiser votre comptabilité'; text='Un bon suivi documentaire aide à la fiscalité.'; bullets=@('Gardez vos relevés bancaires.', 'Conservez les factures et documents utiles.', 'Notez les changements de compte ou méthode.') }
    ); related=@('/argent/retraits.html','/argent/factures.html','/compte/donnees-personnelles.html','/revenus/calcul-royalties.html') },
    @{ category='argent'; slug='factures'; title='Factures et paiements'; description='Suivez vos factures, abonnements et paiements pour mieux gérer votre activité.'; sections=@(
        @{ title='1. Comprendre la facturation'; text='La facturation permet de suivre les services activés et les montants dus.'; bullets=@('Vérifiez chaque facture.', 'Contrôlez les infos de facturation.', 'Gardez les documents utiles pour votre comptabilité.') },
        @{ title='2. Diagnostiquer le paiement'; text='Les paiements peuvent être refusés ou bloqués pour plusieurs raisons.'; bullets=@('Vérifiez votre carte et ses détails.', 'Contrôlez la méthode de paiement active.', 'Réagissez vite aux échecs.') },
        @{ title='3. Préparer les prochaines factures'; text='Une bonne gestion évite les erreurs de paiement.'; bullets=@('Mettez à jour vos infos de facturation.', 'Contrôlez les renouvellements et services actifs.', 'Gardez un historique clair des paiements.') }
    ); related=@('/argent/retraits.html','/argent/verification-paiement.html','/compte/donnees-personnelles.html','/argent/commissions.html') },
    @{ category='argent'; slug='verification-paiement'; title='Vérification du paiement'; description='Contrôlez les méthodes de paiement pour éviter les blocages et retards.'; sections=@(
        @{ title='1. Vérifier les données'; text='Une erreur sur la carte ou le compte peut retarder un paiement.'; bullets=@('Vérifiez le titulaire et date d’expiration.', 'Contrôlez vos informations bancaires.', 'Assurez-vous que la méthode est active.') },
        @{ title='2. Suivre l’état du paiement'; text='Le suivi des paiements aide la trésorerie.'; bullets=@('Surveillez les alertes de paiement.', 'Gardez un historique des montants et dates.', 'Vérifiez les éventuels échecs ou blocages.') },
        @{ title='3. Réagir à un échec'; text='Le bon réflexe aide à résoudre rapidement le souci.'; bullets=@('Contactez le support si besoin.', 'Vérifiez l’état du compte ou de la carte.', 'Conservez les confirmations et captures utiles.') }
    ); related=@('/argent/factures.html','/argent/retraits.html','/compte/connexion-securite.html','/compte/support-demande.html') },
    @{ category='revenus'; slug='calcul-royalties'; title='Calcul des royalties'; description='Comprenez le calcul des royalties et le rôle des plateformes dans la rémunération.'; sections=@(
        @{ title='1. Comprendre le principe'; text='Les royalties proviennent de la monétisation et de la diffusion de votre musique.'; bullets=@('Le revenu dépend du pays et du service.', 'Les modèles de monétisation peuvent varier.', 'Les données sont consolidées par période.') },
        @{ title='2. Lire le dashboard'; text='Les tableaux de revenus montrent les tendances utiles.'; bullets=@('Comparez revenues par plateforme.', 'Suivez les variations sur plusieurs mois.', 'Repérez les morceaux à forte croissance.') },
        @{ title='3. Réduire les erreurs'; text='Des données propres améliorent le calcul et l’interprétation.'; bullets=@('Vérifiez métadonnées et credits.', 'Contrôlez les featuring et remixes.', 'Gardez vos données de catalogue à jour.') }
    ); related=@('/revenus/royalties-spotify.html','/revenus/dashboard-royalties.html','/argent/retraits.html','/sortie/metadata.html') },
    @{ category='revenus'; slug='royalties-spotify'; title='Royalties Spotify'; description='Comprenez la façon dont Spotify rémunère votre musique et les facteurs qui influencent le montant.'; sections=@(
        @{ title='1. Comprendre le stream'; text='Un stream ne correspond pas à une somme fixe universelle.'; bullets=@('Le montant varie selon le pays.', 'Le contexte d’écoute influence le résultat.', 'Les revenus sont consolidés par période.') },
        @{ title='2. Lire vos revenus'; text='Le dashboard est un outil utile pour comparer les performances.'; bullets=@('Comparez les titres les plus écoutés.', 'Vérifiez les pays qui portent les écoutes.', 'Analysez l’évolution sur plusieurs semaines.') },
        @{ title='3. Améliorer les résultats'; text='Le bon niveau de stratégie améliore la croissance de vos chiffres.'; bullets=@('Mettez en place une cadence de sorties claire.', 'Utilisez Spotify for Artists pour ajuster votre communication.', 'Gardez votre image et visuels cohérents.') }
    ); related=@('/artiste/spotify-for-artists.html','/revenus/calcul-royalties.html','/revenus/royalties-apple.html','/artiste/spotify-analytics.html') },
    @{ category='revenus'; slug='royalties-apple'; title='Royalties Apple Music'; description='Suivez les revenus générés sur Apple Music et comparez-les avec vos autres canaux.'; sections=@(
        @{ title='1. Comprendre la logique'; text='Apple Music fait partie du portefeuille global de revenus d’un artiste.'; bullets=@('Le montant dépend de la région.', 'Les offres premium influencent la monétisation.', 'Le niveau d’écoutes reste le facteur principal.') },
        @{ title='2. Évaluer les performances'; text='Le suivi par région et par sortie aide à comprendre les tendances.'; bullets=@('Comparez Apple Music aux autres plateformes.', 'Suivez la performance par campagne.', 'Repérez les morceaux qui se distinguent.') },
        @{ title='3. Relier travail et action'; text='Le marketing et la musique doivent rester cohérents.'; bullets=@('Gardez une présence visuelle forte.', 'Soyez cohérent dans les messages et visuels.', 'Traitez chaque sortie comme une étape du parcours artistique.') }
    ); related=@('/artiste/apple-for-artists.html','/revenus/calcul-royalties.html','/revenus/royalties-spotify.html','/artiste/apple-music-release.html') },
    @{ category='revenus'; slug='royalties-amazon'; title='Royalties Amazon Music'; description='Comprenez les revenus générés sur Amazon Music et leur lien avec votre distribution.'; sections=@(
        @{ title='1. Lire les données'; text='Amazon Music peut devenir une source utile à surveiller.'; bullets=@('Comparez les revenus par pays.', 'Suivez les performances par sortie.', 'Observez le lien entre promotion et croissance.') },
        @{ title='2. Interpréter les revenus'; text='Les montants peuvent varier selon les marchés.'; bullets=@('Les usages peuvent différer selon les publics.', 'Les métadonnées et les données doivent rester propres.', 'Un bon reporting évite les mauvaises lectures.') },
        @{ title='3. Planifier la suite'; text='Le but est d’accroître la valeur de chaque sortie.'; bullets=@('Travaillez la cohérence visuelle.', 'Renforcez les contenus selon les résultats.', 'Gardez un plan de promotion sur plusieurs plateformes.') }
    ); related=@('/artiste/amazon-music-for-artists.html','/revenus/royalties-spotify.html','/revenus/dashboard-royalties.html','/sortie/calendrier-sorties.html') },
    @{ category='revenus'; slug='royalties-youtube'; title='Royalties YouTube'; description='Suivez les revenus générés par vos contenus et par votre présence musicale sur YouTube.'; sections=@(
        @{ title='1. Identifier les sources'; text='YouTube peut générer des revenus via plusieurs mécanismes.'; bullets=@('Comparez les performances des vidéos et pistes.', 'Étudiez les vues et temps de lecture.', 'Surveillez vos sources de trafic.') },
        @{ title='2. Contrôler les droits'; text='La gestion des droits influence les revenus et les validations.'; bullets=@('Gardez les informations de droits à jour.', 'Vérifiez les contenus associés.', 'Suivez les éléments de monétisation.') },
        @{ title='3. Optimiser le placement'; text='Le visuel et la structure du contenu comptent beaucoup.'; bullets=@('Gardez les miniatures lisibles.', 'Améliorez le message visuel.', 'Utilisez les résultats pour ajuster votre plan de publication.') }
    ); related=@('/artiste/youtube-studio.html','/revenus/calcul-royalties.html','/artiste/oac.html','/sortie/pochette.html') },
    @{ category='revenus'; slug='royalties-deezer'; title='Royalties Deezer'; description='Analysez vos revenus sur Deezer pour ajuster votre stratégie de présence.'; sections=@(
        @{ title='1. Mesurer les écoutes'; text='Deezer peut produire un flux de revenus utile si l’audience est bonne.'; bullets=@('Comparez les morceaux par progression.', 'Observez la région et la période.', 'Suivez les différences entre plateformes.') },
        @{ title='2. Lire le reporting'; text='Le reporting offre des signaux très utiles.'; bullets=@('Comparez Deezer à Spotify et Apple Music.', 'Mettez les écoutes en lien avec la communication.', 'Gardez un historique des variations.') },
        @{ title='3. Décider de la suite'; text='Les résultats doivent guider les décisions de promotion.'; bullets=@('Mettez en avant les morceaux qui montent.', 'Renforcez la communication sur les sorties.', 'Adaptez le calendrier selon les chiffres.') }
    ); related=@('/artiste/deezer-for-creators.html','/revenus/calcul-royalties.html','/revenus/royalties-spotify.html','/artiste/spotify-analytics.html') },
    @{ category='revenus'; slug='dashboard-royalties'; title='Dashboard de royalties'; description='Utilisez votre dashboard comme outil de pilotage pour comprendre vos revenus.'; sections=@(
        @{ title='1. Lire les indicateurs'; text='Le dashboard centralise les revenus et données globales.'; bullets=@('Suivez les revenus par période.', 'Comparez les sorties sur plusieurs mois.', 'Repérez les anomalies ou changements soudains.') },
        @{ title='2. Organiser le suivi'; text='Les chiffres doivent être régulièrement lus et compris.'; bullets=@('Mettez en place un suivi régulier.', 'Notez les pistes qui gagnent du terrain.', 'Utilisez les chiffres pour guider le calendrier.') },
        @{ title='3. Prendre des décisions'; text='Les données doivent déclencher des actions concrètes.'; bullets=@('Relancez les morceaux qui montent.', 'Réduisez les efforts sur les pistes qui stagnent.', 'Gardez une vue claire sur revenus et retraits.') }
    ); related=@('/revenus/recapitulatif-mensuel.html','/argent/retraits.html','/revenus/calcul-royalties.html','/artiste/spotify-analytics.html') },
    @{ category='revenus'; slug='recapitulatif-mensuel'; title='Récapitulatif mensuel des revenus'; description='Faites le point chaque mois sur vos performances et votre santé financière.'; sections=@(
        @{ title='1. Lire le récapitulatif'; text='Le mensuel permet de comparer le mois avec les précédents.'; bullets=@('Comparez les plateformes et sorties.', 'Identifiez les pistes les plus performantes.', 'Repérez les avancées ou points faibles.') },
        @{ title='2. Préparer les décisions'; text='Le suivi mensuel aide à corriger ou amplifier vos actions.'; bullets=@('Mettez à jour votre plan de promotion.', 'Réduisez les efforts sur les pistes qui ne décolent pas.', 'Renforcez les morceaux qui montent.') },
        @{ title='3. Relier revenus et actions'; text='Le dashboard ne sert à rien s’il ne guide pas la décision.'; bullets=@('Conservez l’historique des sorties.', 'Ajustez votre cadence de publication.', 'Gardez une vue claire sur vos retraits.') }
    ); related=@('/revenus/dashboard-royalties.html','/argent/retraits.html','/revenus/calcul-royalties.html','/artiste/spotify-analytics.html') },
    @{ category='sortie'; slug='metadata'; title='Métadonnées de sortie'; description='Renseignez les bonnes métadonnées pour une diffusion propre et homogène.'; sections=@(
        @{ title='1. Les infos essentielles'; text='Les métadonnées structurent la publication sur les plateformes.'; bullets=@('Le titre, artiste et genre doivent être corrects.', 'Les featuring et labels doivent être clairs.', 'Les informations de version doivent être précises.') },
        @{ title='2. Vérifier les codes'; text='Les codes de référence sont indispensables.'; bullets=@('Contrôlez chaque ISRC ou UPC.', 'Vérifiez les données de publication.', 'Mettez à jour les éléments dès que nécessaire.') },
        @{ title='3. Préparer la publication'; text='La vérification finale évite les retards de diffusion.'; bullets=@('Contrôlez visuels et textes de sortie.', 'Vérifiez les dates et status de validation.', 'Gardez la cohérence entre compte artiste et distribution.') }
    ); related=@('/sortie/isrc-upc.html','/sortie/creer.html','/sortie/calendrier-sorties.html','/artiste/spotify-for-artists.html') },
    @{ category='sortie'; slug='isrc-upc'; title='ISRC et UPC'; description='Comprenez ces identifiants pour sécuriser votre catalogue et vos droits.'; sections=@(
        @{ title='1. Rôle de l’ISRC'; text='L’ISRC identifie chaque enregistrement musical.'; bullets=@('Chaque piste doit avoir son propre code.', 'Il aide au suivi des droits et revenus.', 'Les erreurs peuvent impacter le reporting.') },
        @{ title='2. Rôle de l’UPC'; text='L’UPC sert à l’identification d’une sortie plus large.'; bullets=@('Il aide à organiser les albums ou EP.', 'Il relie la publication à votre catalogue.', 'Il peut servir à la validation globale d’une sortie.') },
        @{ title='3. Bon usage pratique'; text='Les codes doivent être correctement gérés.'; bullets=@('Gardez les codes dans un document de travail.', 'Vérifiez-les avant chaque publication.', 'Restez cohérent entre fichiers et données de distribution.') }
    ); related=@('/sortie/metadata.html','/sortie/creer.html','/sortie/copyright.html','/technique/metadata-audio.html') },
    @{ category='sortie'; slug='creer'; title='Créer une sortie'; description='Suivez les bonnes étapes pour publier votre morceau, EP ou album dans de bonnes conditions.'; sections=@(
        @{ title='1. Préparer le projet'; text='Une sortie commence bien avant le lancement.'; bullets=@('Vérifiez la piste finale.', 'Validez les visuels et données.', 'Assurez-vous de la cohérence entre musique et message.') },
        @{ title='2. Renseigner les informations'; text='Les informations de sortie doivent être complètes et nettes.'; bullets=@('Ajoutez le titre, les featuring et les genres.', 'Contrôlez les visuels et formats.', 'Gardez l’alignement avec votre identité artistique.') },
        @{ title='3. Valider avant publication'; text='Le dernier contrôle évite les erreurs de diffusion.'; bullets=@('Surveillez le statut de validation.', 'Vérifiez les liens et données.', 'Ne lancez pas sans contrôle final.') }
    ); related=@('/sortie/metadata.html','/sortie/statut.html','/sortie/pochette.html','/sortie/calendrier-sorties.html') },
    @{ category='sortie'; slug='calendrier-sorties'; title='Calendrier de sortie'; description='Planifiez vos dates pour mieux gérer les délais, la promotion et les validations.'; sections=@(
        @{ title='1. Structurer le calendrier'; text='Le calendrier sert de plan de travail avant la publication.'; bullets=@('Définissez la date de sortie.', 'Préparez les teasers et annonces.', 'Gardez des marges de validation.') },
        @{ title='2. Préparer l’avance'; text='La préparation se fait bien avant le lancement.'; bullets=@('Rendez les fichiers et visuels prêts.', 'Préparez la communication sur les réseaux.', 'Gardez du temps pour les corrections.') },
        @{ title='3. Ajuster selon les résultats'; text='Les chiffres doivent aider à raffiner votre plan.'; bullets=@('Comparez les sorties précédentes.', 'Adaptez le calendrier si la tendance change.', 'Continuez d’ajuster votre tempo de sortie.') }
    ); related=@('/sortie/creer.html','/sortie/metadata.html','/sortie/release-day.html','/artiste/spotify-for-artists.html') },
    @{ category='sortie'; slug='copyright'; title='Copyright et droits de publication'; description='Sécurisez vos droits et assurez le bon traitement des contributions.'; sections=@(
        @{ title='1. Clarifier la propriété'; text='Chaque sortie doit refléter les bons contributeurs et droits.'; bullets=@('Documentez les auteurs et producteurs.', 'Gardez une trace des featuring.', 'Assurez-vous des crédits clairs.') },
        @{ title='2. Préparer la déclaration'; text='Les droits doivent être validés avant la publication.'; bullets=@('Vérifiez les accords et contributions.', 'Conservez les documents et accord de travail.', 'Restez conforme aux règles de votre structure.') },
        @{ title='3. Protéger votre catalogue'; text='La rigueur sur les droits évite les conflits.'; bullets=@('Ne publiez pas un projet plus tôt que nécessaire.', 'Gardez une trace de vos validations.', 'Assurez-vous que les informations sont propres.') }
    ); related=@('/sortie/metadata.html','/sortie/isrc-upc.html','/compte/contrats.html','/compte/permissions.html') },
    @{ category='sortie'; slug='planning-sorties'; title='Planning de sortie et promotion'; description='Construisez une feuille de route claire pour la promotion et le lancement.'; sections=@(
        @{ title='1. Préparer la promotion'; text='La meilleure sortie est souvent celle qui est préparée en avance.'; bullets=@('Planifiez le message sur les réseaux.', 'Préparez teaser et visuels.', 'Gardez une logique cohérente entre musique et communication.') },
        @{ title='2. Organiser le lancement'; text='Le jour J doit rester fluide.'; bullets=@('Publiez les liens et messages utiles.', 'Assurez-vous que toutes les plateformes sont alignées.', 'Préparez-vous à réagir aux premiers retours.') },
        @{ title='3. Ajuster après le lancement'; text='LES premiers retours peuvent guider la suite.'; bullets=@('Analysez les premiers jours de performance.', 'Relancez les contenus qui fonctionnent.', 'Utilisez les résultats pour la prochaine sortie.') }
    ); related=@('/sortie/calendrier-sorties.html','/sortie/creer.html','/artiste/spotify-for-artists.html','/artiste/youtube-studio.html') },
    @{ category='sortie'; slug='prerelease'; title='Pré-release et teaser'; description='Mettez en place un teaser pour créer l’anticipation avant la sortie officielle.'; sections=@(
        @{ title='1. Créer l’anticipation'; text='Le teaser doit donner envie d’écouter sans tout révéler.'; bullets=@('Montrez un extrait bien choisi.', 'Mettez en avant l’émotion ou la promesse du morceau.', 'Gardez le visuel cohérent avec l’univers.') },
        @{ title='2. Choisir le bon format'; text='Le format dépend du message et de votre cible.'; bullets=@('Instagram, TikTok, Shorts ou stories sont utiles.', 'Choisissez le format qui porte le mieux votre idée.', 'Adaptez le message à votre audience.') },
        @{ title='3. Diriger vers le lancement'; text='Le teaser doit stimuler l’intérêt et la curiosité.'; bullets=@('Ajoutez les bons liens.', 'Rappelez la date de publication.', 'Gardez votre image visuelle cohérente.') }
    ); related=@('/sortie/planning-sorties.html','/artiste/spotify-for-artists.html','/artiste/youtube-studio.html','/sortie/pochette.html') },
    @{ category='sortie'; slug='release-day'; title='Jour J de la sortie'; description='Contrôlez le lancement pour éviter les erreurs et capter l’attention dès les premières heures.'; sections=@(
        @{ title='1. Vérifier avant lancement'; text='Le dernier contrôle est souvent plus important que l’on ne pense.'; bullets=@('Vérifiez le titre, artiste et visuels.', 'Contrôlez les status de validation.', 'Mettez à jour les éléments de communication.') },
        @{ title='2. Animer la diffusion'; text='Les premiers moments doivent rester propres et lisibles.'; bullets=@('Publiez les messages sur les réseaux.', 'Assurez-vous que les liens sont visibles.', 'Ayez une communication cohérente.') },
        @{ title='3. Suivre immédiatement'; text='Les premières heures peuvent orienter la suite de la sortie.'; bullets=@('Surveillez les écoutes et interactions.', 'Vérifiez les commentaires et signalements.', 'Réagissez vite si quelque chose semble bloqué.') }
    ); related=@('/sortie/planning-sorties.html','/sortie/statut.html','/artiste/spotify-analytics.html','/artiste/youtube-studio.html') },
    @{ category='sortie'; slug='plateforme-checklist'; title='Checklist de sortie par plateforme'; description='Passez en revue les éléments essentiels avant la publication sur les plateformes majeures.'; sections=@(
        @{ title='1. Vérifier le profil visuel'; text='Chaque plateforme exige une présence cohérente et lisible.'; bullets=@('Contrôlez la photo, bannière et bio.', 'Gardez les liens actifs.', 'Testez le rendu mobile.') },
        @{ title='2. Contrôler les métadonnées'; text='Les mauvaises données peuvent retarder la diffusion.'; bullets=@('Vérifiez titres, artistes, genres, codes.', 'Contrôlez langues et règles associées.', 'Mettez à jour les infos avant publication.') },
        @{ title='3. Valider la sortie finale'; text='Le dernier contrôle évite les erreurs de diffusion.'; bullets=@('Vérifiez les status avant date de sortie.', 'Préparez une dernière vérification 24h avant.', 'Ne publiez pas sans dernier contrôle.') }
    ); related=@('/sortie/metadata.html','/artiste/spotify-for-artists.html','/artiste/apple-for-artists.html','/artiste/amazon-music-for-artists.html') },
    @{ category='sortie'; slug='pochette'; title='Pochette et formats'; description='Vérifiez les formats, dimensions et règles visuelles avant de publier votre art work.'; sections=@(
        @{ title='1. Respecter les standards'; text='Une couverture claire aide la découverte de votre musique.'; bullets=@('Vérifiez les dimensions requises.', 'Évitez le texte trop petit.', 'Gardez une composition lisible sur mobile.') },
        @{ title='2. Organiser la composition'; text='Le visuel doit être fort sans être encombré.'; bullets=@('Choisissez une hiérarchie visuelle claire.', 'Gardez un équilibre entre image et texte.', 'Assurez-vous que le nom du projet ressort.') },
        @{ title='3. Vérifier avant publication'; text='Le visuel doit être contrôlé comme le son.'; bullets=@('Testez la couverture sur mobile et ordinateur.', 'Contrôlez la lisibilité sur petits formats.', 'Validez la couverture avant dernière étape de mise en ligne.') }
    ); related=@('/sortie/ma.html','/technique/cover-standards.html','/artiste/spotify-artist-profile.html','/sortie/metadata.html') },
    @{ category='sortie'; slug='statut'; title='Statut de sortie'; description='Comprenez les états de validation et les différents statuts d’une publication.'; sections=@(
        @{ title='1. Les différents statuts'; text='Les plateformes exposent plusieurs niveaux d’état au cours du traitement.'; bullets=@('En préparation', 'En validation', 'Acceptée ou rejetée selon les éléments.') },
        @{ title='2. Lire le statut'; text='Un bon statut aide à savoir ce qu’il reste à faire.'; bullets=@('Vérifiez si le fichier est bien reçu.', 'Contrôlez si les données ou visuels doivent être corrigés.', 'Étudiez les messages de rejet ou d’alerte.') },
        @{ title='3. Réagir vite'; text='La réaction rapide évite les retards de lancement.'; bullets=@('Corrigez les erreurs dès qu’elles apparaissent.', 'Conservez la trace des validations.', 'Gardez un retour régulier sur les sorties en cours.') }
    ); related=@('/sortie/creer.html','/sortie/release-day.html','/sortie/metadata.html','/compte/support-demande.html') },
    @{ category='sortie'; slug='ma'; title='Motion Art'; description='Créez des visuels animés pour renforcer votre image et l’impact de votre sortie.'; sections=@(
        @{ title='1. Définir l’objectif visuel'; text='Le Motion Art doit apporter de la force et de l’identité.'; bullets=@('Le mouvement doit soutenir le thème.', 'Il doit rester lisible sans son.', 'Gardez un réel lien avec votre univers.') },
        @{ title='2. Choisir les dimensions'; text='Les visuels animés demandent un rendu précis.'; bullets=@('Vérifiez les recommandations de format.', 'Testez la durée et le cadrage.', 'Laissez des marges pour éviter les coupures.') },
        @{ title='3. Vérifier la qualité'; text='La production visuelle doit rester propre et professionnelle.'; bullets=@('Contrôlez la fluidité du mouvement.', 'Vérifiez la luminosité et lisibilité.', 'Teste la rendue sur mobile et ordinateur.') }
    ); related=@('/sortie/pochette.html','/technique/motion-art.html','/artiste/apple-music-release.html','/sortie/planning-sorties.html') },
    @{ category='sortie'; slug='dolby-atmos'; title='Dolby Atmos et son immersif'; description='Préparez votre son pour un rendu plus immersif avec Dolby Atmos.'; sections=@(
        @{ title='1. Comprendre le format'; text='Dolby Atmos apporte de la profondeur et de la spatialisation.'; bullets=@('Le son évolue à travers l’espace.', 'Le rendu peut être plus immersif.', 'Le projet doit être prêt à l’écoute spatiale.') },
        @{ title='2. Préparer les fichiers'; text='La préparation passe par une bonne mix et une bonne lecture.'; bullets=@('Vérifiez la qualité du master.', 'Analysez votre rendu sur plusieurs appareils.', 'Contrôlez les éléments de spatialisation.') },
        @{ title='3. Valider le rendu'; text='Le meilleur résultat vient de la bonne préparation.'; bullets=@('Écoutez sur plusieurs systèmes.', 'Vérifiez les éléments de balance et profondeur.', 'Gardez un rendu cohérent avec votre univers.') }
    ); related=@('/sortie/adm.html','/technique/streaming-quality.html','/technique/mastering.html','/technique/audio-wav.html') },
    @{ category='sortie'; slug='adm'; title='Apple Digital Master'; description='Préparez votre master Apple Digital Master pour un rendu de qualité maximale.'; sections=@(
        @{ title='1. Comprendre le concept'; text='L’Apple Digital Master vise à conserver un rendu premium sur Apple Music.'; bullets=@('Le son doit rester le plus fidèle possible au master.', 'Le rendu se doit d’être propre et lisible.', 'Le son doit rester équilibré sur plusieurs écoutes.') },
        @{ title='2. Préparer le fichier'; text='Le master doit être livré comme un travail de référence.'; bullets=@('Vérifiez le master final.', 'Contrôlez le rendu et la dynamique.', 'Écoutez sur plusieurs systèmes et écouteurs.') },
        @{ title='3. Valider avant publication'; text='Un master prêt est la meilleure base de publication.'; bullets=@('Vérifiez les paramètres de livraison.', 'Contrôlez le rendu final.', 'Assurez-vous que le master est bien aligné sur les standards.') }
    ); related=@('/sortie/dolby-atmos.html','/technique/audio-wav.html','/technique/mastering.html','/artiste/apple-for-artists.html') },
    @{ category='technique'; slug='audio-wav'; title='Fichiers WAV et qualité audio'; description='Travaillez avec des fichiers audio de qualité pour garder la précision de votre mix.'; sections=@(
        @{ title='1. Choisir le format'; text='Le WAV reste un format très utile pour garder la qualité et la dynamique.'; bullets=@('Le format est souvent utilisé pour le master.', 'Il garde la précision du mix final.', 'Il aide à préserver la sensation sonore initiale.') },
        @{ title='2. Préparer les fichiers'; text='Le rendu dépend aussi de la préparation avant livraison.'; bullets=@('Contrôlez la longueur, le nommage et les silences.', 'Surveillez les niveaux de sortie.', 'Vérifiez le rendu global avant finalisation.') },
        @{ title='3. Vérifier avant livraison'; text='C’est la dernière étape avant publication.'; bullets=@('Écoutez sur différents appareils.', 'Vérifiez les défauts de mixage.', 'Contrôlez les éventuels artefacts ou saturations.') }
    ); related=@('/technique/mastering.html','/technique/quality-control.html','/sortie/creer.html','/sortie/dolby-atmos.html') },
    @{ category='technique'; slug='mastering'; title='Mastering et finition sonore'; description='Le mastering finalise le son et améliore son rendu sur les plateformes.'; sections=@(
        @{ title='1. Comprendre le mastering'; text='Le mastering apporte plus de cohérence et de lisibilité au projet.'; bullets=@('Il homogénéise les niveaux.', 'Il rend le projet plus lisible.', 'Il améliore la cohérence sur les écouteurs et enceintes.') },
        @{ title='2. Éviter les erreurs'; text='Le mastering reste un acte très sensible.'; bullets=@('Évitez la saturation inutile.', 'Ne forcez pas le volume.', 'Gardez un rendu propre et naturel.') },
        @{ title='3. Vérifier la compatibilité'; text='Le rendu final doit être prêt pour la distribution.'; bullets=@('Contrôlez le volume moyen.', 'Testez sur différents systèmes.', 'Assurez-vous que le son reste agréable et émotionnel.') }
    ); related=@('/technique/audio-wav.html','/technique/quality-control.html','/sortie/adm.html','/sortie/dolby-atmos.html') },
    @{ category='technique'; slug='cover-standards'; title='Standards des pochettes et visuels'; description='Respectez les formats, dimensions et règles visuelles des plateformes.'; sections=@(
        @{ title='1. Respecter le format'; text='Les plateformes recherchent une image claire et lisible.'; bullets=@('Vérifiez les dimensions.', 'Évitez le texte trop petit.', 'Gardez la composition simple sur mobile.') },
        @{ title='2. Optimiser la composition'; text='La composition aide à faire reconnaître votre musique.'; bullets=@('Choisissez une hiérarchie visuelle claire.', 'Contrôlez l’équilibre entre texte et image.', 'Restez cohérent avec votre univers visuel.') },
        @{ title='3. Vérifier la compatibilité'; text='Le visuel doit être testé avant livraison.'; bullets=@('Testez sur mobile et ordinateur.', 'Contrôlez la lisibilité à petite taille.', 'Respectez les recommandations de résolution.') }
    ); related=@('/sortie/pochette.html','/sortie/ma.html','/artiste/spotify-artist-profile.html','/artiste/apple-music-release.html') },
    @{ category='technique'; slug='motion-art'; title='Motion Art et visuels animés'; description='Créez des visuels animés pour donner plus d’impact à votre musique.'; sections=@(
        @{ title='1. Définir l’objectif visuel'; text='Le motion art doit soutenir le thème du morceau.'; bullets=@('Le mouvement doit renforcer le message.', 'Le visuel doit rester lisible sans son.', 'Gardez une cohérence avec votre univers.') },
        @{ title='2. Choisir les bonnes dimensions'; text='Le visuel animé doit être préparé selon les recommandations.'; bullets=@('Vérifiez les dimensions et durée recommandées.', 'Laissez des marges visuelles.', 'Testez la mise en page sur plusieurs écrans.') },
        @{ title='3. Vérifier la qualité de sortie'; text='Le résultat visuel doit rester propre et professionnel.'; bullets=@('Contrôlez la fluidité du mouvement.', 'Vérifiez la luminosité et le rendu.', 'Assurez-vous que le message est lisible.') }
    ); related=@('/sortie/ma.html','/technique/cover-standards.html','/artiste/apple-music-release.html','/sortie/planning-sorties.html') },
    @{ category='technique'; slug='quality-control'; title='Contrôle qualité avant livraison'; description='Passez un contrôle final pour éviter les erreurs techniques ou de diffusion.'; sections=@(
        @{ title='1. Vérifier le son'; text='Le contrôle sonore doit couvrir le rendu et les niveaux.'; bullets=@('Écoutez sur plusieurs systèmes.', 'Contrôlez la clarté et les niveaux.', 'Vérifiez les défauts de mastering.') },
        @{ title='2. Vérifier les fichiers'; text='Le fichier final doit être pré-qualifié avant la publication.'; bullets=@('Contrôlez taille, durée et nommage.', 'Vérifiez qu’aucun élément de livraison n’ait été oublié.', 'Assurez-vous de la version finale.') },
        @{ title='3. Préparer la feuille de route'; text='Le contrôle doit être global, pas uniquement sur le son.'; bullets=@('Vérifiez visuels et textes associés.', 'Contrôlez le statut de publication.', 'Gardez une checklist pour la prochaine sortie.') }
    ); related=@('/technique/audio-wav.html','/technique/mastering.html','/sortie/statut.html','/sortie/metadata.html') },
    @{ category='technique'; slug='metadata-audio'; title='Métadonnées audio et identification'; description='Gérez les métadonnées audio pour que les fichiers soient solides et exploitables.'; sections=@(
        @{ title='1. Renseigner le fichier'; text='Les métadonnées jouent un rôle clé dans la crédibilité de la livraison.'; bullets=@('Le titre, artiste, album et genre doivent être bien renseignés.', 'Les descriptions doivent rester cohérentes.', 'Les données doivent correspondre à votre distribution.') },
        @{ title='2. Vérifier les identifiants'; text='Les identifiants permettent de suivre votre catalogue.'; bullets=@('Vérifiez ISRC et UPC.', 'Contrôlez les crédits et featuring.', 'Assurez-vous que la version soit the right one.') },
        @{ title='3. Préparer les livraisons'; text='La propreté des données rend la diffusion meilleure.'; bullets=@('Conservez un fichier de référence.', 'Renseignez les données avant validation.', 'Mettez à jour les informations selon le projet.') }
    ); related=@('/sortie/metadata.html','/sortie/isrc-upc.html','/technique/quality-control.html','/sortie/creer.html') },
    @{ category='technique'; slug='streaming-quality'; title='Qualité de streaming et compatibilité'; description='Optimisez le rendu de vos pistes pour une meilleure expérience d’écoute sur les plateformes.'; sections=@(
        @{ title='1. Prendre en compte la compression'; text='Les services de streaming compressent le signal, mais un master bien préparé garde un meilleur rendu.'; bullets=@('Le mastering doit être pensé pour le streaming.', 'Les niveaux doivent rester clairs et naturels.', 'Le rendu doit être agréable sur mobile et casque.') },
        @{ title='2. Éviter les erreurs de rendu'; text='Les petits détails peuvent déterminer le ressenti global.'; bullets=@('Vérifiez les niveaux trop hauts ou bas.', 'Contrôlez le bruit et les artefacts.', 'Écoutez sur plusieurs appareils.') },
        @{ title='3. Préparer la prochaine livraison'; text='Le bon niveau de qualité se construit sur la répétition.'; bullets=@('Gardez des réglages de référence.', 'Comparez les résultats obtenus.', 'Travaillez la cohérence de rendu entre sorties.') }
    ); related=@('/technique/mastering.html','/technique/audio-wav.html','/sortie/adm.html','/sortie/dolby-atmos.html') },
    @{ category='technique'; slug='audio-format-check'; title='Vérifier les formats audio avant publication'; description='Passez un dernier contrôle sur vos fichiers avant de publier votre musique.'; sections=@(
        @{ title='1. Tester le fichier final'; text='Le test final évite les erreurs de format et de rendu.'; bullets=@('Contrôlez le nommage et la durée.', 'Vérifiez la bonne version du fichier.', 'Écoutez le master sur différents appareils.') },
        @{ title='2. Vérifier les fichiers annexes'; text='La livraison complète évite les retards de validation.'; bullets=@('Vérifiez les visuels et documents associés.', 'Maintenez un bon ordre de fichiers.', 'Supprimez les doublons inutiles.') },
        @{ title='3. Préparer le suivi'; text='Le bon suivi évite les mauvaises surprises.'; bullets=@('Gardez une trace des réglages et tests.', 'Notez les erreurs à éviter.', 'Utilisez les retours pour les prochaines sorties.') }
    ); related=@('/technique/quality-control.html','/technique/audio-wav.html','/sortie/creer.html','/sortie/statut.html') }
)

function Build-ArticleHtml($entry) {
    $sectionsHtml = ''
    foreach ($section in $entry.sections) {
        $bulletHtml = ''
        foreach ($bullet in $section.bullets) {
            $bulletHtml += "<li>$bullet</li>"
        }
        $sectionsHtml += "<h2>$($section.title)</h2><p>$($section.text)</p><ul>$bulletHtml</ul>"
    }

    $relatedHtml = ''
    foreach ($link in $entry.related) {
        $label = ($link.Split('/')[-1].Replace('.html','')).Replace('-',' ')
        $label = [System.Globalization.CultureInfo]::CurrentCulture.TextInfo.ToTitleCase($label)
        $relatedHtml += '<li><a href="' + $link + '" class="article">' + $label + '</a></li>'
    }

    return @"
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="$($entry.description)">
    <meta name="theme-color" content="#FC8FB0">
    <link rel="stylesheet" href="/assets/css/style.css">
    <link rel="stylesheet" href="/assets/css/articles.css">
    <script src="/assets/js/cursor.js" defer></script>
    <title>$($entry.title) | Support Morgann Music CP</title>
</head>
<body>
    <div id="navbar"></div>
    <script type="module" src="/assets/navbar/navbar.js" defer></script>
    <main class="article-page-container">
        <nav class="article-nav-buttons">
            <a href="/index.html" class="article-btn-nav">Accueil</a>
            <a href="/$($entry.category)/index.html" class="article-btn-nav">$($entry.category.ToUpperInvariant().Substring(0,1))$($entry.category.Substring(1))</a>
        </nav>
        <h1>$($entry.title)</h1>
        <p>$($entry.description)</p>
        $sectionsHtml
        <h2>Articles liés</h2>
        <ul>$relatedHtml</ul>
    </main>
    <div id="footer"></div>
</body>
</html>
"@
}

foreach ($entry in $articles) {
    $categoryDir = Join-Path $root $entry.category
    New-Item -ItemType Directory -Path $categoryDir -Force | Out-Null
    $targetPath = Join-Path $categoryDir ($entry.slug + '.html')
    [System.IO.File]::WriteAllText($targetPath, (Build-ArticleHtml $entry), [System.Text.UTF8Encoding]::new($true))
}

# Create category index pages if missing
$categoryLabels = @{
    'artiste'='Artiste & Plateformes';
    'compte'='Compte & accès';
    'argent'='Argent & paiements';
    'revenus'='Revenus & royalties';
    'sortie'='Sorties & publication';
    'technique'='Technique & qualité audio';
}

foreach ($category in $categoryLabels.Keys) {
    $indexPath = Join-Path (Join-Path $root $category) 'index.html'
    $cards = ''
    foreach ($entry in $articles | Where-Object { $_.category -eq $category }) {
        $cards += @"
        <div class="article-card" data-title="$($entry.title.ToLowerInvariant()) $($entry.description.ToLowerInvariant())">
            <div class="article-icon-wrapper" style="width:50px;height:50px;background:#f3f4f6;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:15px;">
                <img src="/assets/img/articles/icones/creer.png" alt="$($entry.title)" style="width:100%;height:100%;object-fit:contain;">
            </div>
            <h3>$($entry.title)</h3>
            <p>$($entry.description)</p>
            <a href="/$category/$($entry.slug).html" class="article-btn">Lire l'article</a>
        </div>
"@
    }

    $indexHtml = @"
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="$($categoryLabels[$category]) — guides et articles sur Morgann Music CP.">
    <meta name="theme-color" content="#FC8FB0">
    <link rel="stylesheet" href="/assets/css/style.css">
    <link rel="stylesheet" href="/assets/css/articles.css">
    <script src="/assets/js/cursor.js" defer></script>
    <title>$($categoryLabels[$category]) | Support Morgann Music CP</title>
</head>
<body>
    <div id="navbar"></div>
    <script type="module" src="/assets/navbar/navbar.js" defer></script>
    <main class="article-page-container">
        <nav class="article-nav-buttons">
            <a href="/index.html" class="article-btn-nav">Accueil</a>
        </nav>
        <h1>$($categoryLabels[$category])</h1>
        <p>Retrouvez ici les guides les plus utiles pour mieux gérer votre activité, vos sorties, vos revenus, votre compte et votre présence artistique.</p>
        <div class="articles-container" style="display:grid;grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:20px; margin-top:30px;">
            $cards
        </div>
    </main>
</body>
</html>
"@
    [System.IO.File]::WriteAllText($indexPath, $indexHtml, [System.Text.UTF8Encoding]::new($true))
}

# Update home page category links
$rootIndex = Join-Path $root 'index.html'
if (Test-Path $rootIndex) {
    $homeText = [System.IO.File]::ReadAllText($rootIndex)
    if ($homeText -notmatch '/artiste/index.html') {
        $homeText = $homeText.Replace('<a href="/sortie/index.html" class="category-chip">Sorties</a>', '<a href="/artiste/index.html" class="category-chip">Artiste</a>')
        $homeText = $homeText.Replace('<a href="/argent/index.html" class="category-chip">Argent</a>', '<a href="/sortie/index.html" class="category-chip">Sorties</a>\n                    <a href="/argent/index.html" class="category-chip">Argent</a>')
        [System.IO.File]::WriteAllText($rootIndex, $homeText, [System.Text.UTF8Encoding]::new($true))
    }
}

Write-Host "Support articles generated: $($articles.Count) pages in $root"
