var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// .wrangler/tmp/pages-ysHghY/functionsWorker-0.08789833279749915.mjs
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
function slugify(text) {
  return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "general";
}
__name(slugify, "slugify");
__name2(slugify, "slugify");
function escapeHtml(value) {
  if (value === null || value === void 0) return "";
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
__name(escapeHtml, "escapeHtml");
__name2(escapeHtml, "escapeHtml");
function escapeXml(value) {
  if (value === null || value === void 0) return "";
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
__name(escapeXml, "escapeXml");
__name2(escapeXml, "escapeXml");
function stripHtml(html) {
  return String(html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
__name(stripHtml, "stripHtml");
__name2(stripHtml, "stripHtml");
function isCrawlerOrBot(request) {
  const url = new URL(request.url);
  if (url.searchParams.has("debug_og") || url.searchParams.has("ssr")) {
    return true;
  }
  const ua = (request.headers.get("User-Agent") || "").toLowerCase();
  if (!ua) return true;
  return /bot|crawl|slurp|spider|facebookexternalhit|facebot|whatsapp|twitterbot|pinterest|telegram|discordbot|opengraph|linkedinbot|slackbot|embedly|outbrain|vkshare|lighthouse|google|bingpreview|duckduckbot|yandex|baiduspider|applebot|checker|inspector|fetch|curl|wget|python|axios|node|preview|scraper|pinger|headless/i.test(ua);
}
__name(isCrawlerOrBot, "isCrawlerOrBot");
__name2(isCrawlerOrBot, "isCrawlerOrBot");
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
__name(getCategoryIcon, "getCategoryIcon");
__name2(getCategoryIcon, "getCategoryIcon");
function renderTemplate(tplHtml, replacements) {
  let output = tplHtml;
  for (const [key, val] of Object.entries(replacements)) {
    output = output.split(`{{${key}}}`).join(val ?? "");
  }
  return output;
}
__name(renderTemplate, "renderTemplate");
__name2(renderTemplate, "renderTemplate");
function buildSsrFooterHtml(allArticles) {
  const year = (/* @__PURE__ */ new Date()).getUTCFullYear();
  const catMap = /* @__PURE__ */ new Map();
  for (const art of allArticles) {
    const name = String(art.category || "G\xE9n\xE9ral").trim() || "G\xE9n\xE9ral";
    const slug = slugify(name);
    if (!catMap.has(slug)) {
      catMap.set(slug, { name, slug, count: 0 });
    }
    catMap.get(slug).count++;
  }
  const categories = Array.from(catMap.values()).sort(
    (a, b) => a.name.localeCompare(b.name, "fr")
  );
  const catLinksHtml = categories.length ? categories.slice(0, 6).map(
    (c) => `<li><a href="/${encodeURIComponent(c.slug)}">${escapeHtml(c.name)} (${c.count})</a></li>`
  ).join("") : `<li><a href="/">Tous les guides</a></li>`;
  return `<div id="footer">
    <footer class="mmcp-footer" role="contentinfo">
        <div class="mmcp-footer-inner">
            <div class="mmcp-footer-brand">
                <a href="/"><img src="/assets/img/logos/logo.png" alt="Morgann Music CP"></a>
                <p>Centre d'aide officiel et base de connaissances de Morgann Music CP.</p>
                <span>Support actif \u2022 ${allArticles.length} article${allArticles.length > 1 ? "s" : ""}</span>
            </div>
            <div class="mmcp-footer-col">
                <h4>Cat\xE9gories d'aide</h4>
                <ul class="mmcp-footer-links">${catLinksHtml}</ul>
            </div>
            <div class="mmcp-footer-col">
                <h4>\xC9cosyst\xE8me MMCP</h4>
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
            <div>\xA9 ${year} Morgann Music CP \u2014 Tous droits r\xE9serv\xE9s.</div>
        </div>
    </footer>
</div>`;
}
__name(buildSsrFooterHtml, "buildSsrFooterHtml");
__name2(buildSsrFooterHtml, "buildSsrFooterHtml");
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
          category: String(row.category || "G\xE9n\xE9ral").trim() || "G\xE9n\xE9ral",
          summary: row.summary || "",
          content: row.content || "",
          updatedAt: row.updated_at || row.created_at || (/* @__PURE__ */ new Date()).toISOString()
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
    const list = Array.isArray(data) ? data : data.articles || [];
    return list.map((row) => ({
      id: row.id,
      slug: row.slug || slugify(row.title),
      title: row.title || "Sans titre",
      category: String(row.category || "G\xE9n\xE9ral").trim() || "G\xE9n\xE9ral",
      summary: row.summary || "",
      content: row.content || "",
      updatedAt: row.updatedAt || row.updated_at || (/* @__PURE__ */ new Date()).toISOString()
    }));
  } catch (err) {
    console.error("Erreur fallback API Worker:", err);
    return [];
  }
}
__name(fetchPublishedArticles, "fetchPublishedArticles");
__name2(fetchPublishedArticles, "fetchPublishedArticles");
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
__name(loadStaticAsset, "loadStaticAsset");
__name2(loadStaticAsset, "loadStaticAsset");
async function renderHomeSsr(context, allArticles) {
  let html = await loadStaticAsset(context, "/index.html");
  const catMap = /* @__PURE__ */ new Map();
  for (const art of allArticles) {
    const catName = String(art.category || "G\xE9n\xE9ral").trim() || "G\xE9n\xE9ral";
    const catSlug = slugify(catName);
    if (!catMap.has(catSlug)) {
      catMap.set(catSlug, { name: catName, slug: catSlug, count: 0 });
    }
    catMap.get(catSlug).count++;
  }
  const categories = Array.from(catMap.values()).sort(
    (a, b) => a.name.localeCompare(b.name, "fr")
  );
  const chipsHtml = categories.map(
    (cat) => `<a href="/${encodeURIComponent(cat.slug)}" class="category-chip-btn">${escapeHtml(cat.name)} <span style="opacity:0.7;">(${cat.count})</span></a>`
  ).join("");
  const cardsHtml = allArticles.length ? allArticles.map((art) => {
    const catName = String(art.category || "G\xE9n\xE9ral").trim() || "G\xE9n\xE9ral";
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
  }).join("") : `<div class="article-card-clean" style="grid-column: 1 / -1; text-align: center;">
         <h3>Aucun article publi\xE9 pour le moment</h3>
         <p>Revenez bient\xF4t pour d\xE9couvrir nos guides Morgann Music CP.</p>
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
    <script type="application/ld+json">${JSON.stringify(jsonLd)}<\/script>
</head>`
  );
  html = html.replace(
    "<!-- Les puces de cat\xE9gories sont inject\xE9es dynamiquement depuis D1 -->",
    chipsHtml
  );
  html = html.replace(
    /<div id="dynamic-articles-container" class="articles-grid-clean">[\s\S]*?<\/div>\s*<\/section>/,
    `<div id="dynamic-articles-container" class="articles-grid-clean">${cardsHtml}</div>
        </section>`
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
__name(renderHomeSsr, "renderHomeSsr");
__name2(renderHomeSsr, "renderHomeSsr");
function buildDynamicSitemapXml(allArticles) {
  const baseUrl = "https://support.mm-cp.uk";
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  let latestGlobalDate = nowIso;
  const catMap = /* @__PURE__ */ new Map();
  for (const art of allArticles) {
    const catName = String(art.category || "G\xE9n\xE9ral").trim() || "G\xE9n\xE9ral";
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
  urls.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/`)}</loc>
    <lastmod>${escapeXml(latestGlobalDate)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`);
  for (const cat of catMap.values()) {
    urls.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/${encodeURIComponent(cat.slug)}`)}</loc>
    <lastmod>${escapeXml(cat.lastmod)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }
  for (const art of allArticles) {
    const catSlug = slugify(art.category || "G\xE9n\xE9ral");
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
__name(buildDynamicSitemapXml, "buildDynamicSitemapXml");
__name2(buildDynamicSitemapXml, "buildDynamicSitemapXml");
async function onRequest(context) {
  const method = context.request.method;
  if (method !== "GET" && method !== "HEAD") {
    return context.next();
  }
  const url = new URL(context.request.url);
  const pathname = url.pathname;
  const isBot = isCrawlerOrBot(context.request);
  if (pathname === "/sitemap.xml") {
    try {
      const allArticles2 = await fetchPublishedArticles(context.env);
      const xml = buildDynamicSitemapXml(allArticles2);
      return new Response(xml, {
        status: 200,
        headers: {
          "Content-Type": "application/xml; charset=utf-8",
          "Cache-Control": "public, max-age=300"
        }
      });
    } catch (err) {
      console.error("Erreur g\xE9n\xE9ration sitemap.xml dynamique:", err);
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
  if (pathname === "/" || pathname === "/index.html") {
    if (!isBot) {
      return context.next();
    }
    try {
      const allArticles2 = await fetchPublishedArticles(context.env);
      return await renderHomeSsr(context, allArticles2);
    } catch (err) {
      console.error("Erreur rendu SSR accueil bot:", err);
      return context.next();
    }
  }
  if (pathname.endsWith(".tpl") || /\.[a-z0-9]{1,8}$/i.test(pathname)) {
    return context.next();
  }
  const segments = pathname.replace(/^\/+|\/+$/g, "").split("/").map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  }).filter(Boolean);
  if (segments.length === 0 || segments.length > 2) {
    return context.next();
  }
  const requestedCatSlug = slugify(segments[0]);
  const requestedArticleSlug = segments[1] ? slugify(segments[1]) : null;
  const allArticles = await fetchPublishedArticles(context.env);
  if (!allArticles.length) {
    return context.next();
  }
  const categoryArticles = allArticles.filter(
    (art) => slugify(art.category) === requestedCatSlug
  );
  if (categoryArticles.length === 0) {
    return context.next();
  }
  const categoryDisplayName = categoryArticles[0].category;
  const iconSrc = getCategoryIcon(categoryDisplayName);
  try {
    if (!requestedArticleSlug) {
      let tpl2 = await loadStaticAsset(context, "/categorie.tpl");
      const uniqueCats = /* @__PURE__ */ new Map();
      for (const art of allArticles) {
        const cSlug = slugify(art.category);
        if (!uniqueCats.has(cSlug)) {
          uniqueCats.set(cSlug, art.category);
        }
      }
      const allCategoriesChips = Array.from(uniqueCats.entries()).sort((a, b) => a[1].localeCompare(b[1], "fr")).map(([cSlug, cName]) => {
        const isCurrent = cSlug === requestedCatSlug;
        return `<a href="/${encodeURIComponent(cSlug)}" class="category-chip" style="${isCurrent ? "background:#FC8FB0;color:#fff;" : ""}">${escapeHtml(cName)}</a>`;
      }).join("");
      const cardsHtml = categoryArticles.map((art) => {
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
      }).join("");
      const countLabel = `${categoryArticles.length} article${categoryArticles.length > 1 ? "s" : ""} disponible${categoryArticles.length > 1 ? "s" : ""}`;
      const canonicalUrl = `https://support.mm-cp.uk/${encodeURIComponent(requestedCatSlug)}`;
      const categorySchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": `${categoryDisplayName} | Support Morgann Music CP`,
        "description": `Tous les articles d'aide de la cat\xE9gorie ${categoryDisplayName} sur le support officiel Morgann Music CP.`,
        "url": canonicalUrl,
        "hasPart": categoryArticles.map((art) => ({
          "@type": "Article",
          "headline": art.title,
          "url": `${canonicalUrl}/${encodeURIComponent(slugify(art.slug || art.title))}`
        }))
      };
      tpl2 = tpl2.replace(
        "</head>",
        `    <link rel="canonical" href="${canonicalUrl}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(categoryDisplayName)} | Support Morgann Music CP">
    <meta name="twitter:description" content="D\xE9couvrez tous nos guides et r\xE9ponses dans la cat\xE9gorie ${escapeHtml(categoryDisplayName)}.">
    <meta name="twitter:image" content="https://mm-cp.uk/assets/img/Bani\xE8res/accueil.png">
    <script type="application/ld+json">${JSON.stringify(categorySchema)}<\/script>
</head>`
      );
      tpl2 = tpl2.replace('<div id="footer"></div>', buildSsrFooterHtml(allArticles));
      const html2 = renderTemplate(tpl2, {
        CATEGORY_NAME: escapeHtml(categoryDisplayName),
        CATEGORY_SLUG: encodeURIComponent(requestedCatSlug),
        ARTICLES_COUNT_LABEL: escapeHtml(countLabel),
        ALL_CATEGORIES_CHIPS: allCategoriesChips,
        ARTICLES_CARDS_HTML: cardsHtml
      });
      return new Response(html2, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": isBot ? "public, max-age=300" : "no-store, no-cache, must-revalidate"
        }
      });
    }
    const article = categoryArticles.find(
      (art) => slugify(art.slug || art.title) === requestedArticleSlug
    );
    if (!article) {
      return context.next();
    }
    let tpl = await loadStaticAsset(context, "/article.tpl");
    const relatedArticles = categoryArticles.filter((a) => a.id !== article.id).slice(0, 3);
    const relatedHtml = relatedArticles.length ? relatedArticles.map((rel) => {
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
    }).join("") : `<div class="article-card" style="grid-column: 1 / -1; text-align: center;">
           <p>C'est le seul article publi\xE9 dans cette cat\xE9gorie pour le moment.</p>
           <a href="/" class="article-btn">Voir toutes les cat\xE9gories</a>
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
      "image": "https://mm-cp.uk/assets/img/Bani\xE8res/accueil.png",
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
    <meta name="twitter:image" content="https://mm-cp.uk/assets/img/Bani\xE8res/accueil.png">
    <script type="application/ld+json">${JSON.stringify(articleSchema)}<\/script>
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
__name(onRequest, "onRequest");
__name2(onRequest, "onRequest");
var routes = [
  {
    routePath: "/:path*",
    mountPath: "/",
    method: "",
    middlewares: [],
    modules: [onRequest]
  }
];
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
__name2(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name2(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name2(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name2(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name2(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name2(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
__name2(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
__name2(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name2(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
__name2(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
__name2(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
__name2(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
__name2(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
__name2(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
__name2(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
__name2(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");
__name2(pathToRegexp, "pathToRegexp");
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
__name2(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
__name2(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name2(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name2(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error) {
      if (isFailOpen) {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name2((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
var drainBody = /* @__PURE__ */ __name2(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
__name2(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name2(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = pages_template_worker_default;
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
__name2(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
__name2(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");
__name2(__facade_invoke__, "__facade_invoke__");
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  static {
    __name(this, "___Facade_ScheduledController__");
  }
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name2(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name2(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name2(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
__name2(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name2((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name2((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
__name2(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;

// C:/Users/Morgann Rachedi/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/pages-dev-util.ts
function isRoutingRuleMatch(pathname, routingRule) {
  if (!pathname) {
    throw new Error("Pathname is undefined.");
  }
  if (!routingRule) {
    throw new Error("Routing rule is undefined.");
  }
  const ruleRegExp = transformRoutingRuleToRegExp(routingRule);
  return pathname.match(ruleRegExp) !== null;
}
__name(isRoutingRuleMatch, "isRoutingRuleMatch");
function transformRoutingRuleToRegExp(rule) {
  let transformedRule;
  if (rule === "/" || rule === "/*") {
    transformedRule = rule;
  } else if (rule.endsWith("/*")) {
    transformedRule = `${rule.substring(0, rule.length - 2)}(/*)?`;
  } else if (rule.endsWith("/")) {
    transformedRule = `${rule.substring(0, rule.length - 1)}(/)?`;
  } else if (rule.endsWith("*")) {
    transformedRule = rule;
  } else {
    transformedRule = `${rule}(/)?`;
  }
  transformedRule = `^${transformedRule.replaceAll(/\./g, "\\.").replaceAll(/\*/g, ".*")}$`;
  return new RegExp(transformedRule);
}
__name(transformRoutingRuleToRegExp, "transformRoutingRuleToRegExp");

// .wrangler/tmp/pages-ysHghY/v13yj0wu8nj.js
var define_ROUTES_default = {
  version: 1,
  include: [
    "/*"
  ],
  exclude: [
    "/assets/*",
    "/favicon.ico"
  ]
};
var routes2 = define_ROUTES_default;
var pages_dev_pipeline_default = {
  fetch(request, env, context) {
    const { pathname } = new URL(request.url);
    for (const exclude of routes2.exclude) {
      if (isRoutingRuleMatch(pathname, exclude)) {
        return env.ASSETS.fetch(request);
      }
    }
    for (const include of routes2.include) {
      if (isRoutingRuleMatch(pathname, include)) {
        const workerAsHandler = middleware_loader_entry_default;
        if (workerAsHandler.fetch === void 0) {
          throw new TypeError("Entry point missing `fetch` handler");
        }
        return workerAsHandler.fetch(request, env, context);
      }
    }
    return env.ASSETS.fetch(request);
  }
};

// C:/Users/Morgann Rachedi/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody2 = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default2 = drainBody2;

// C:/Users/Morgann Rachedi/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError2(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError2(e.cause)
  };
}
__name(reduceError2, "reduceError");
var jsonError2 = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError2(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default2 = jsonError2;

// .wrangler/tmp/bundle-uEVgq9/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__2 = [
  middleware_ensure_req_body_drained_default2,
  middleware_miniflare3_json_error_default2
];
var middleware_insertion_facade_default2 = pages_dev_pipeline_default;

// C:/Users/Morgann Rachedi/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__2 = [];
function __facade_register__2(...args) {
  __facade_middleware__2.push(...args.flat());
}
__name(__facade_register__2, "__facade_register__");
function __facade_invokeChain__2(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__2(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__2, "__facade_invokeChain__");
function __facade_invoke__2(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__2(request, env, ctx, dispatch, [
    ...__facade_middleware__2,
    finalMiddleware
  ]);
}
__name(__facade_invoke__2, "__facade_invoke__");

// .wrangler/tmp/bundle-uEVgq9/middleware-loader.entry.ts
var __Facade_ScheduledController__2 = class ___Facade_ScheduledController__2 {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__2)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler2(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__2(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__2(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler2, "wrapExportedHandler");
function wrapWorkerEntrypoint2(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__2(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__2(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint2, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY2;
if (typeof middleware_insertion_facade_default2 === "object") {
  WRAPPED_ENTRY2 = wrapExportedHandler2(middleware_insertion_facade_default2);
} else if (typeof middleware_insertion_facade_default2 === "function") {
  WRAPPED_ENTRY2 = wrapWorkerEntrypoint2(middleware_insertion_facade_default2);
}
var middleware_loader_entry_default2 = WRAPPED_ENTRY2;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__2 as __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default2 as default
};
//# sourceMappingURL=v13yj0wu8nj.js.map
