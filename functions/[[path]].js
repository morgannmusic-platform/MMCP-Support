/**
 * Cloudflare Pages Function : functions/[[path]].js
 * Gère dynamiquement le rendu côté serveur (SSR sans navigateur pour crawlers & OpenGraph) :
 *  - /                                -> rend index.html enrichi pour les bots/crawlers (OG + JSON-LD + liens statiques)
 *  - /<categorie-slug>                -> rend categorie.tpl (SSR complet + OG)
 *  - /<categorie-slug>/<article-slug> -> rend article.tpl (SSR complet + OG + JSON-LD Article)
 */

function slugify(text) {
    return String(text || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "general";
}

function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function escapeXml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function stripHtml(html) {
    return String(html || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function isCrawlerOrBot(request) {
    const url = new URL(request.url);
    if (url.searchParams.has("debug_og") || url.searchParams.has("ssr")) {
        return true;
    }
    const ua = (request.headers.get("User-Agent") || "").toLowerCase();
    if (!ua) return true;
    return /bot|crawl|slurp|spider|facebookexternalhit|facebot|whatsapp|twitterbot|pinterest|telegram|discordbot|opengraph|linkedinbot|slackbot|embedly|outbrain|vkshare|lighthouse|google|bingpreview|duckduckbot|yandex|baiduspider|applebot|checker|inspector|fetch|curl|wget|python|axios|node|preview|scraper|pinger|headless/i.test(ua);
}

function getCategoryIcon(categoryName) {
    const key = slugify(categoryName);
    if (key.includes("argent") || key.includes("paiement")) return "/assets/img/articles/icones/paiement.png";
    if (key.includes("revenu") || key.includes("royalt")) return "/assets/img/articles/icones/royalties.png";
    if (key.includes("technique") || key.includes("audio") || key.includes("atmos")) return "/assets/img/articles/icones/audio.png";
    if (key.includes("pochette") || key.includes("cover")) return "/assets/img/articles/icones/pochette.png";
    if (key.includes("statut")) return "/assets/img/articles/icones/statut.png";
    if (key.includes("artiste") || key.includes("oac")) return "/assets/img/articles/icones/oac.png";
    return "/assets/img/articles/icones/creer.png";
}

function renderTemplate(tplHtml, replacements) {
    let output = tplHtml;
    for (const [key, val] of Object.entries(replacements)) {
        output = output.split(`{{${key}}}`).join(val ?? "");
    }
    return output;
}

/**
 * Construit le HTML SSR du pied de page dynamique (catégories D1 + liens officiels)
 */
function buildSsrFooterHtml(allArticles) {
    const year = new Date().getUTCFullYear();
    const catMap = new Map();
    for (const art of allArticles) {
        const name = String(art.category || "Général").trim() || "Général";
        const slug = slugify(name);
        if (!catMap.has(slug)) {
            catMap.set(slug, { name, slug, count: 0 });
        }
        catMap.get(slug).count++;
    }

    const categories = Array.from(catMap.values()).sort((a, b) =>
        a.name.localeCompare(b.name, "fr")
    );

    const catLinksHtml = categories.length
        ? categories
            .slice(0, 6)
            .map(
                (c) =>
                    `<li><a href="/${encodeURIComponent(c.slug)}">${escapeHtml(c.name)} (${c.count})</a></li>`
            )
            .join("")
        : `<li><a href="/">Tous les guides</a></li>`;

    return `<div id="footer">
    <footer class="mmcp-footer" role="contentinfo">
        <div class="mmcp-footer-inner">
            <div class="mmcp-footer-brand">
                <a href="/"><img src="/assets/img/logos/logo.png" alt="Morgann Music CP"></a>
                <p>Centre d'aide officiel et base de connaissances de Morgann Music CP.</p>
                <span>Support actif • ${allArticles.length} article${allArticles.length > 1 ? "s" : ""}</span>
            </div>
            <div class="mmcp-footer-col">
                <h4>Catégories d'aide</h4>
                <ul class="mmcp-footer-links">${catLinksHtml}</ul>
            </div>
            <div class="mmcp-footer-col">
                <h4>Écosystème MMCP</h4>
                <ul class="mmcp-footer-links">
                    <li><a href="https://mm-cp.uk/">Site officiel</a></li>
                    <li><a href="https://mm-cp.uk/portail/">Portail Artiste</a></li>
                    <li><a href="https://play.morgannmusic.uk/">Morgann Music Play</a></li>
                    <li><a href="https://link.morgannmusic.uk/">Morgann Music Link</a></li>
                </ul>
            </div>
            <div class="mmcp-footer-col">
                <h4>Assistance directe</h4>
                <ul class="mmcp-footer-links">
                    <li><a href="https://mm-cp.uk/portail/support.html">Ouvrir un ticket</a></li>
                    <li><a href="https://mm-cp.uk/#contact">Nous contacter</a></li>
                    <li><a href="mailto:support@mm-cp.uk">support@mm-cp.uk</a></li>
                </ul>
            </div>
        </div>
        <div class="mmcp-footer-bottom">
            <div>© ${year} Morgann Music CP — Tous droits réservés.</div>
        </div>
    </footer>
</div>`;
}

/**
 * Récupère tous les articles publiés depuis D1 (env.DB) ou en fallback depuis l'API Worker.
 */
async function fetchPublishedArticles(env) {
    if (env && env.DB) {
        try {
            const { results } = await env.DB.prepare(
                "SELECT * FROM support_articles WHERE is_published = 1 ORDER BY sort_order ASC, id DESC"
            ).all();
            if (Array.isArray(results) && results.length > 0) {
                return results.map((row) => ({
                    id: row.id,
                    slug: row.slug || slugify(row.title),
                    title: row.title || "Sans titre",
                    category: String(row.category || "Général").trim() || "Général",
                    summary: row.summary || "",
                    content: row.content || "",
                    updatedAt: row.updated_at || row.created_at || new Date().toISOString()
                }));
            }
        } catch (err) {
            console.error("Erreur lecture D1 directe dans Pages Function:", err);
        }
    }

    try {
        const res = await fetch("https://api.worker.mm-cp.uk/api/support/articles", {
            headers: { "Accept": "application/json" }
        });
        if (!res.ok) return [];
        const data = await res.json();
        const list = Array.isArray(data) ? data : (data.articles || []);
        return list.map((row) => ({
            id: row.id,
            slug: row.slug || slugify(row.title),
            title: row.title || "Sans titre",
            category: String(row.category || "Général").trim() || "Général",
            summary: row.summary || "",
            content: row.content || "",
            updatedAt: row.updatedAt || row.updated_at || new Date().toISOString()
        }));
    } catch (err) {
        console.error("Erreur fallback API Worker:", err);
        return [];
    }
}

/**
 * Charge un fichier HTML / .tpl depuis les assets statiques de Cloudflare Pages
 */
async function loadStaticAsset(context, assetPath) {
    const origin = new URL(context.request.url).origin;
    const assetUrl = `${origin}${assetPath}`;

    let res = null;
    if (context.env && context.env.ASSETS) {
        res = await context.env.ASSETS.fetch(new Request(assetUrl));
    } else {
        res = await fetch(assetUrl);
    }

    if (!res || !res.ok) {
        throw new Error(`Impossible de charger l'asset ${assetPath} (${res ? res.status : "no response"})`);
    }
    return await res.text();
}

/**
 * Génère le HTML complet de l'accueil pré-rendu côté serveur (sans JS requis pour crawlers & OG)
 */
async function renderHomeSsr(context, allArticles) {
    let html = await loadStaticAsset(context, "/index.html");

    const catMap = new Map();
    for (const art of allArticles) {
        const catName = String(art.category || "Général").trim() || "Général";
        const catSlug = slugify(catName);
        if (!catMap.has(catSlug)) {
            catMap.set(catSlug, { name: catName, slug: catSlug, count: 0 });
        }
        catMap.get(catSlug).count++;
    }

    const categories = Array.from(catMap.values()).sort((a, b) =>
        a.name.localeCompare(b.name, "fr")
    );

    const chipsHtml = categories
        .map(
            (cat) =>
                `<a href="/${encodeURIComponent(cat.slug)}" class="category-chip-btn">${escapeHtml(cat.name)} <span style="opacity:0.7;">(${cat.count})</span></a>`
        )
        .join("");

    const cardsHtml = allArticles.length
        ? allArticles
            .map((art) => {
                const catName = String(art.category || "Général").trim() || "Général";
                const catSlug = slugify(catName);
                const artSlug = slugify(art.slug || art.title);
                const magicUrl = `/${encodeURIComponent(catSlug)}/${encodeURIComponent(artSlug)}`;
                const rawText = stripHtml(art.content);
                const excerpt = art.summary || (rawText.length > 135 ? rawText.slice(0, 135) + "..." : rawText);
                const iconSrc = getCategoryIcon(catName);

                return `
            <article class="article-card-clean">
              <div>
                <div class="article-card-top">
                  <div class="article-card-icon">
                    <img src="${escapeHtml(iconSrc)}" alt="${escapeHtml(catName)}">
                  </div>
                  <span class="article-card-cat">${escapeHtml(catName)}</span>
                </div>
                <h3>${escapeHtml(art.title)}</h3>
                <p>${escapeHtml(excerpt)}</p>
              </div>
              <a href="${magicUrl}" class="article-card-cta">Lire l'article</a>
            </article>
          `;
            })
            .join("")
        : `<div class="article-card-clean" style="grid-column: 1 / -1; text-align: center;">
         <h3>Aucun article publié pour le moment</h3>
         <p>Revenez bientôt pour découvrir nos guides Morgann Music CP.</p>
       </div>`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Support | Morgann Music CP",
        "description": "Centre d'aide et base de connaissances officielle de Morgann Music CP.",
        "url": "https://support.mm-cp.uk/",
        "hasPart": allArticles.slice(0, 50).map((art) => ({
            "@type": "Article",
            "headline": art.title,
            "about": art.category,
            "url": `https://support.mm-cp.uk/${encodeURIComponent(slugify(art.category))}/${encodeURIComponent(slugify(art.slug || art.title))}`
        }))
    };

    html = html.replace(
        "</head>",
        `    <link rel="canonical" href="https://support.mm-cp.uk/">
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>`
    );

    html = html.replace(
        "<!-- Les puces de catégories sont injectées dynamiquement depuis D1 -->",
        chipsHtml
    );

    html = html.replace(
        /<div id="dynamic-articles-container" class="articles-grid-clean">[\s\S]*?<\/div>\s*<\/section>/,
        `<div id="dynamic-articles-container" class="articles-grid-clean">${cardsHtml}</div>\n        </section>`
    );

    html = html.replace('<div id="footer"></div>', buildSsrFooterHtml(allArticles));

    return new Response(html, {
        status: 200,
        headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=300"
        }
    });
}

/**
 * Génère dynamiquement le sitemap.xml complet depuis les catégories et articles D1
 */
function buildDynamicSitemapXml(allArticles) {
    const baseUrl = "https://support.mm-cp.uk";
    const nowIso = new Date().toISOString();

    // Calculer la date de dernière mise à jour globale et par catégorie
    let latestGlobalDate = nowIso;
    const catMap = new Map();

    for (const art of allArticles) {
        const catName = String(art.category || "Général").trim() || "Général";
        const catSlug = slugify(catName);
        const artDate = art.updatedAt || nowIso;

        if (artDate > latestGlobalDate) {
            latestGlobalDate = artDate;
        }

        if (!catMap.has(catSlug)) {
            catMap.set(catSlug, {
                slug: catSlug,
                lastmod: artDate
            });
        } else if (artDate > catMap.get(catSlug).lastmod) {
            catMap.get(catSlug).lastmod = artDate;
        }
    }

    const urls = [];

    // 1. Page d'accueil du support
    urls.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/`)}</loc>
    <lastmod>${escapeXml(latestGlobalDate)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`);

    // 2. Pages de catégories (/<categorie-slug>)
    for (const cat of catMap.values()) {
        urls.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/${encodeURIComponent(cat.slug)}`)}</loc>
    <lastmod>${escapeXml(cat.lastmod)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
    }

    // 3. Pages d'articles (/<categorie-slug>/<article-slug>)
    for (const art of allArticles) {
        const catSlug = slugify(art.category || "Général");
        const artSlug = slugify(art.slug || art.title);
        const artLastMod = art.updatedAt || nowIso;

        urls.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/${encodeURIComponent(catSlug)}/${encodeURIComponent(artSlug)}`)}</loc>
    <lastmod>${escapeXml(artLastMod)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`);
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
}

export async function onRequest(context) {
    const method = context.request.method;
    if (method !== "GET" && method !== "HEAD") {
        return context.next();
    }

    const url = new URL(context.request.url);
    const pathname = url.pathname;
    const isBot = isCrawlerOrBot(context.request);

    // ============================================================================
    // SITEMAP DYNAMIQUE (/sitemap.xml) & ROBOTS.TXT (/robots.txt)
    // ============================================================================
    if (pathname === "/sitemap.xml") {
        try {
            const allArticles = await fetchPublishedArticles(context.env);
            const xml = buildDynamicSitemapXml(allArticles);
            return new Response(xml, {
                status: 200,
                headers: {
                    "Content-Type": "application/xml; charset=utf-8",
                    "Cache-Control": "public, max-age=300"
                }
            });
        } catch (err) {
            console.error("Erreur génération sitemap.xml dynamique:", err);
            return new Response(
                `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://support.mm-cp.uk/</loc></url></urlset>`,
                {
                    status: 200,
                    headers: { "Content-Type": "application/xml; charset=utf-8" }
                }
            );
        }
    }

    if (pathname === "/robots.txt") {
        const robotsTxt = [
            "User-agent: *",
            "Allow: /",
            "Disallow: /*.tpl$",
            "",
            "Sitemap: https://support.mm-cp.uk/sitemap.xml"
        ].join("\n");

        return new Response(robotsTxt, {
            status: 200,
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "public, max-age=3600"
            }
        });
    }

    // ============================================================================
    // ACCUEIL "/" : RENDU SSR SANS NAVIGATEUR POUR LES CRAWLERS & OPENGRAPH
    // ============================================================================
    if (pathname === "/" || pathname === "/index.html") {
        if (!isBot) {
            return context.next();
        }
        try {
            const allArticles = await fetchPublishedArticles(context.env);
            return await renderHomeSsr(context, allArticles);
        } catch (err) {
            console.error("Erreur rendu SSR accueil bot:", err);
            return context.next();
        }
    }

    // Laisser passer les templates directs et tous les fichiers statiques (.css, .js, .png, .html, etc.)
    if (pathname.endsWith(".tpl") || /\.[a-z0-9]{1,8}$/i.test(pathname)) {
        return context.next();
    }

    // Nettoyer les segments de l'URL : ex "/distribution/mon-article/" -> ["distribution", "mon-article"]
    const segments = pathname
        .replace(/^\/+|\/+$/g, "")
        .split("/")
        .map((s) => {
            try {
                return decodeURIComponent(s);
            } catch {
                return s;
            }
        })
        .filter(Boolean);

    if (segments.length === 0 || segments.length > 2) {
        return context.next();
    }

    const requestedCatSlug = slugify(segments[0]);
    const requestedArticleSlug = segments[1] ? slugify(segments[1]) : null;

    const allArticles = await fetchPublishedArticles(context.env);
    if (!allArticles.length) {
        return context.next();
    }

    // Filtrer les articles appartenant à la catégorie demandée
    const categoryArticles = allArticles.filter(
        (art) => slugify(art.category) === requestedCatSlug
    );

    // Si aucune catégorie ne correspond, laisser Cloudflare Pages continuer (page statique ou 404)
    if (categoryArticles.length === 0) {
        return context.next();
    }

    const categoryDisplayName = categoryArticles[0].category;
    const iconSrc = getCategoryIcon(categoryDisplayName);

    try {
        // ============================================================================
        // CAS 1 : URL DE TYPE /<categorie> -> RENDU SSR DE categorie.tpl (BOTS & HUMANS)
        // ============================================================================
        if (!requestedArticleSlug) {
            let tpl = await loadStaticAsset(context, "/categorie.tpl");

            const uniqueCats = new Map();
            for (const art of allArticles) {
                const cSlug = slugify(art.category);
                if (!uniqueCats.has(cSlug)) {
                    uniqueCats.set(cSlug, art.category);
                }
            }

            const allCategoriesChips = Array.from(uniqueCats.entries())
                .sort((a, b) => a[1].localeCompare(b[1], "fr"))
                .map(([cSlug, cName]) => {
                    const isCurrent = cSlug === requestedCatSlug;
                    return `<a href="/${encodeURIComponent(cSlug)}" class="category-chip" style="${isCurrent ? "background:#FC8FB0;color:#fff;" : ""}">${escapeHtml(cName)}</a>`;
                })
                .join("");

            const cardsHtml = categoryArticles
                .map((art) => {
                    const artSlug = slugify(art.slug || art.title);
                    const excerpt = art.summary || stripHtml(art.content).slice(0, 140) + "...";
                    return `
            <div class="article-card">
              <div class="article-icon-wrapper">
                <img src="${escapeHtml(iconSrc)}" alt="${escapeHtml(categoryDisplayName)}">
              </div>
              <h3>${escapeHtml(art.title)}</h3>
              <p>${escapeHtml(excerpt)}</p>
              <a href="/${encodeURIComponent(requestedCatSlug)}/${encodeURIComponent(artSlug)}" class="article-btn">Lire l'article</a>
            </div>
          `;
                })
                .join("");

            const countLabel = `${categoryArticles.length} article${categoryArticles.length > 1 ? "s" : ""} disponible${categoryArticles.length > 1 ? "s" : ""}`;
            const canonicalUrl = `https://support.mm-cp.uk/${encodeURIComponent(requestedCatSlug)}`;

            const categorySchema = {
                "@context": "https://schema.org",
                "@type": "CollectionPage",
                "name": `${categoryDisplayName} | Support Morgann Music CP`,
                "description": `Tous les articles d'aide de la catégorie ${categoryDisplayName} sur le support officiel Morgann Music CP.`,
                "url": canonicalUrl,
                "hasPart": categoryArticles.map((art) => ({
                    "@type": "Article",
                    "headline": art.title,
                    "url": `${canonicalUrl}/${encodeURIComponent(slugify(art.slug || art.title))}`
                }))
            };

            tpl = tpl.replace(
                "</head>",
                `    <link rel="canonical" href="${canonicalUrl}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(categoryDisplayName)} | Support Morgann Music CP">
    <meta name="twitter:description" content="Découvrez tous nos guides et réponses dans la catégorie ${escapeHtml(categoryDisplayName)}.">
    <meta name="twitter:image" content="https://mm-cp.uk/assets/img/Banières/accueil.png">
    <script type="application/ld+json">${JSON.stringify(categorySchema)}</script>
</head>`
            );

            tpl = tpl.replace('<div id="footer"></div>', buildSsrFooterHtml(allArticles));

            const html = renderTemplate(tpl, {
                CATEGORY_NAME: escapeHtml(categoryDisplayName),
                CATEGORY_SLUG: encodeURIComponent(requestedCatSlug),
                ARTICLES_COUNT_LABEL: escapeHtml(countLabel),
                ALL_CATEGORIES_CHIPS: allCategoriesChips,
                ARTICLES_CARDS_HTML: cardsHtml
            });

            return new Response(html, {
                status: 200,
                headers: {
                    "Content-Type": "text/html; charset=utf-8",
                    "Cache-Control": isBot ? "public, max-age=300" : "no-store, no-cache, must-revalidate"
                }
            });
        }

        // ============================================================================
        // CAS 2 : URL DE TYPE /<categorie>/<article> -> RENDU SSR DE article.tpl
        // ============================================================================
        const article = categoryArticles.find(
            (art) => slugify(art.slug || art.title) === requestedArticleSlug
        );

        if (!article) {
            return context.next();
        }

        let tpl = await loadStaticAsset(context, "/article.tpl");

        const relatedArticles = categoryArticles.filter((a) => a.id !== article.id).slice(0, 3);
        const relatedHtml = relatedArticles.length
            ? relatedArticles
                .map((rel) => {
                    const relSlug = slugify(rel.slug || rel.title);
                    const excerpt = rel.summary || stripHtml(rel.content).slice(0, 110) + "...";
                    return `
              <div class="article-card">
                <div class="article-icon-wrapper">
                  <img src="${escapeHtml(iconSrc)}" alt="${escapeHtml(categoryDisplayName)}">
                </div>
                <h3>${escapeHtml(rel.title)}</h3>
                <p>${escapeHtml(excerpt)}</p>
                <a href="/${encodeURIComponent(requestedCatSlug)}/${encodeURIComponent(relSlug)}" class="article-btn">Lire l'article</a>
              </div>
            `;
                })
                .join("")
            : `<div class="article-card" style="grid-column: 1 / -1; text-align: center;">
           <p>C'est le seul article publié dans cette catégorie pour le moment.</p>
           <a href="/" class="article-btn">Voir toutes les catégories</a>
         </div>`;

        const formattedDate = new Date(article.updatedAt).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const summaryText = article.summary || stripHtml(article.content).slice(0, 160);
        const finalArticleSlug = encodeURIComponent(slugify(article.slug || article.title));
        const canonicalArticleUrl = `https://support.mm-cp.uk/${encodeURIComponent(requestedCatSlug)}/${finalArticleSlug}`;

        const articleSchema = {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": article.title,
            "description": summaryText,
            "articleSection": categoryDisplayName,
            "dateModified": article.updatedAt,
            "mainEntityOfPage": canonicalArticleUrl,
            "image": "https://mm-cp.uk/assets/img/Banières/accueil.png",
            "publisher": {
                "@type": "Organization",
                "name": "Morgann Music CP",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://mm-cp.uk/assets/img/icons/sombre.png"
                }
            }
        };

        tpl = tpl.replace(
            "</head>",
            `    <link rel="canonical" href="${canonicalArticleUrl}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(article.title)} | Support Morgann Music CP">
    <meta name="twitter:description" content="${escapeHtml(summaryText)}">
    <meta name="twitter:image" content="https://mm-cp.uk/assets/img/Banières/accueil.png">
    <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>
</head>`
        );

        tpl = tpl.replace('<div id="footer"></div>', buildSsrFooterHtml(allArticles));

        const html = renderTemplate(tpl, {
            CATEGORY_NAME: escapeHtml(categoryDisplayName),
            CATEGORY_SLUG: encodeURIComponent(requestedCatSlug),
            ARTICLE_TITLE: escapeHtml(article.title),
            ARTICLE_SLUG: finalArticleSlug,
            ARTICLE_SUMMARY: escapeHtml(summaryText),
            UPDATED_DATE: escapeHtml(formattedDate),
            ARTICLE_CONTENT_HTML: article.content,
            RELATED_ARTICLES_HTML: relatedHtml
        });

        return new Response(html, {
            status: 200,
            headers: {
                "Content-Type": "text/html; charset=utf-8",
                "Cache-Control": isBot ? "public, max-age=300" : "no-store, no-cache, must-revalidate"
            }
        });
    } catch (err) {
        console.error("Erreur rendu Pages Function:", err);
        return context.next();
    }
}