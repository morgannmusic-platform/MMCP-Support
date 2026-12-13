document.addEventListener("DOMContentLoaded", async () => {
    const host = document.querySelector("#footer");
    if (!host || host.querySelector(".mmcp-footer")) return;

    let articles = [];
    try {
        const response = await fetch("https://api.worker.mm-cp.uk/api/support/articles", { cache: "no-store" });
        if (response.ok) {
            const data = await response.json();
            articles = Array.isArray(data) ? data : (data.articles || []);
        }
    } catch (_) {
        // Le footer reste disponible avec les liens essentiels en cas d'indisponibilité API.
    }

    const categories = new Map();
    for (const article of articles) {
        const name = String(article.category || "Général").trim() || "Général";
        const slug = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "general";
        categories.set(slug, { name, slug, count: (categories.get(slug)?.count || 0) + 1 });
    }

    const categoryHtml = [...categories.values()].sort((a, b) => a.name.localeCompare(b.name, "fr")).slice(0, 6).map(category =>
        `<li><a href="/${encodeURIComponent(category.slug)}">${category.name} (${category.count})</a></li>`
    ).join("") || '<li><a href="/">Tous les guides</a></li>';

    const year = new Date().getUTCFullYear();
    host.innerHTML = `
        <footer class="mmcp-footer" role="contentinfo">
            <div class="mmcp-footer-inner">
                <div class="mmcp-footer-brand">
                    <a href="/"><img src="/assets/img/logos/logo.png" alt="Morgann Music CP"></a>
                    <p>Centre d'aide officiel et base de connaissances de Morgann Music CP.</p>
                    <span>Support actif • ${articles.length} article${articles.length > 1 ? "s" : ""}</span>
                </div>
                <div class="mmcp-footer-col">
                    <h4>Catégories d'aide</h4>
                    <ul class="mmcp-footer-links">${categoryHtml}</ul>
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
            <div class="mmcp-footer-bottom"><div>© ${year} Morgann Music CP — Tous droits réservés.</div></div>
        </footer>`;
});
