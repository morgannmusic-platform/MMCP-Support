<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="Tous les articles d'aide de la catégorie {{CATEGORY_NAME}} sur le support officiel Morgann Music CP.">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#3B82F6">

    <meta property="og:type" content="website">
    <meta property="og:url" content="https://support.mm-cp.uk/{{CATEGORY_SLUG}}">
    <meta property="og:title" content="{{CATEGORY_NAME}} | Support Morgann Music CP">
    <meta property="og:description" content="Découvrez tous nos guides et réponses dans la catégorie {{CATEGORY_NAME}}.">
    <meta property="og:image" content="https://mm-cp.uk/assets/img/Banières/accueil.png">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:site_name" content="Morgann Music CP">

    <link rel="stylesheet" href="/assets/css/style.css">
    <link rel="stylesheet" href="/assets/css/accueil.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js" defer></script>
    <script src="/assets/js/accueil.js" defer></script>
    <script src="/assets/js/global-search.js" defer></script>
    <script src="/assets/js/footer.js" defer></script>

    <title>{{CATEGORY_NAME}} | Support Morgann Music CP</title>
    <style>
    html,
    body {
        height: auto !important;
        min-height: 100% !important;
        overflow-x: hidden !important;
        overflow-y: auto !important;
        position: static !important;
    }

    .accueil,
    .articles-section,
    .articles-container,
    .support-article-wrapper {
        height: auto !important;
        max-height: none !important;
        overflow: visible !important;
    }
</style>
</head>

<body>
    <div id="navbar"></div>
    <script type="module" src="/assets/navbar/navbar.js" defer></script>

    <section class="accueil">
        <div class="logo"><img src="/assets/img/logos/logo.png" alt="Logo Morgann Music CP"></div>

        <div class="titre">
            <p style="margin-bottom: 12px;">
                <a href="/" class="category-chip" style="text-decoration: none;">← Retour à l'accueil du support</a>
            </p>
            <h1>{{CATEGORY_NAME}}</h1>
            <p style="opacity: 0.85; margin-top: 8px;">{{ARTICLES_COUNT_LABEL}}</p>
        </div>

        <section class="articles-section">
            <div class="articles-header">
                <h2>Articles de cette catégorie</h2>
                <div class="category-links" aria-label="Autres catégories de support">
                    {{ALL_CATEGORIES_CHIPS}}
                </div>
            </div>

            <div class="articles-container">
                {{ARTICLES_CARDS_HTML}}
            </div>
        </section>
    </section>

    <div id="footer"></div>
</body>

</html>