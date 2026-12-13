<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="{{ARTICLE_SUMMARY}}">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#3B82F6">

    <meta property="og:type" content="article">
    <meta property="og:url" content="https://support.mm-cp.uk/{{CATEGORY_SLUG}}/{{ARTICLE_SLUG}}">
    <meta property="og:title" content="{{ARTICLE_TITLE}} | Support Morgann Music CP">
    <meta property="og:description" content="{{ARTICLE_SUMMARY}}">
    <meta property="og:image" content="https://mm-cp.uk/assets/img/Banières/accueil.png">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:site_name" content="Morgann Music CP">

    <link rel="stylesheet" href="/assets/css/style.css">
    <link rel="stylesheet" href="/assets/css/accueil.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js" defer></script>
    <script src="/assets/js/accueil.js" defer></script>
    <script src="/assets/js/global-search.js" defer></script>
    <script src="/assets/js/footer.js" defer></script>

    <style>
        .support-article-wrapper {
            width: 100%;
            max-width: 900px;
            margin: 30px auto 60px;
            padding: 36px 40px;
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(59, 130, 246, 0.35);
            border-radius: 32px;
            box-shadow: 0 18px 45px rgba(0, 0, 0, 0.08);
            color: #0f172a;
            text-align: left;
        }

        .support-breadcrumb {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
            font-size: 13px;
            font-weight: 600;
            margin-bottom: 20px;
            color: #64748b;
        }

        .support-breadcrumb a {
            color: #3B82F6;
            text-decoration: none;
        }

        .support-breadcrumb a:hover {
            text-decoration: underline;
        }

        .support-article-meta {
            font-size: 13px;
            color: #64748b;
            margin-bottom: 26px;
            padding-bottom: 16px;
            border-bottom: 1px solid rgba(148, 163, 184, 0.25);
        }

        .support-article-body {
            font-size: 16px;
            line-height: 1.8;
            color: #1e293b;
        }

        .support-article-body h1,
        .support-article-body h2,
        .support-article-body h3 {
            color: #0f172a;
            margin: 24px 0 10px;
        }

        .support-article-body p {
            margin-bottom: 14px;
        }

        .support-article-body ul,
        .support-article-body ol {
            padding-left: 24px;
            margin-bottom: 16px;
        }

        .support-article-body blockquote {
            border-left: 4px solid #3B82F6;
            background: rgba(59, 130, 246, 0.12);
            padding: 12px 18px;
            border-radius: 0 14px 14px 0;
            margin: 18px 0;
        }

        .support-article-body a,
        .support-article-body a.wiki-support-link {
            color: #3B82F6;
            background: rgba(59, 130, 246, 0.15);
            padding: 2px 7px;
            border-radius: 6px;
            font-weight: 600;
            text-decoration: underline;
        }

        .support-related-box {
            max-width: 900px;
            margin: 0 auto 40px;
        }

        @media (max-width: 768px) {
            .support-article-wrapper {
                padding: 24px 20px;
                border-radius: 24px;
            }
        }
    </style>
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

    <title>{{ARTICLE_TITLE}} | Support Morgann Music CP</title>
</head>

<body>
    <div id="navbar"></div>
    <script type="module" src="/assets/navbar/navbar.js" defer></script>

    <section class="accueil">
        <div class="logo"><img src="/assets/img/logos/logo.png" alt="Logo Morgann Music CP"></div>

        <article class="support-article-wrapper">
            <nav class="support-breadcrumb" aria-label="Fil d'Ariane">
                <a href="/">Support</a>
                <span>›</span>
                <a href="/{{CATEGORY_SLUG}}">{{CATEGORY_NAME}}</a>
                <span>›</span>
                <span>{{ARTICLE_TITLE}}</span>
            </nav>

            <h1 style="font-size: clamp(26px, 4vw, 36px); margin: 0 0 10px; color: #0f172a;">
                {{ARTICLE_TITLE}}
            </h1>

            <div class="support-article-meta">
                Catégorie : <strong>{{CATEGORY_NAME}}</strong> • Mis à jour le {{UPDATED_DATE}}
            </div>

            <div class="support-article-body">
                {{ARTICLE_CONTENT_HTML}}
            </div>
        </article>

        <section class="articles-section support-related-box">
            <div class="articles-header">
                <h2>Dans la même catégorie ({{CATEGORY_NAME}})</h2>
            </div>
            <div class="articles-container">
                {{RELATED_ARTICLES_HTML}}
            </div>
        </section>
    </section>

    <div id="footer"></div>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('.support-article-body a[href]').forEach((link) => {
                const href = link.getAttribute('href');
                if (!href || href.startsWith('#')) return;

                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');

                link.addEventListener('click', (e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    const win = window.open('about:blank', '_blank', 'noopener,noreferrer');
                    if (win) {
                        win.location.replace(link.href);
                    } else {
                        window.open(link.href, '_blank', 'noopener,noreferrer');
                    }
                });
            });
        });
    </script>
</body>
</body>

</html>