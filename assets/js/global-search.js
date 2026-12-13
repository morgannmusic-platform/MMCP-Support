document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('article-search');
    const articleCards = Array.from(document.querySelectorAll('.article-card'));

    if (!searchInput || articleCards.length === 0) {
        return;
    }

    if (searchInput.dataset.searchBound === 'true') {
        return;
    }
    searchInput.dataset.searchBound = 'true';

    const normalize = (value = '') => value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

    const applySearch = () => {
        const rawQuery = searchInput.value || '';
        const query = normalize(rawQuery);
        const terms = query ? query.split(/\s+/).filter(Boolean) : [];
        let visibleCount = 0;

        articleCards.forEach((card) => {
            const title = normalize(card.querySelector('h3')?.textContent || '');
            const desc = normalize(card.querySelector('p')?.textContent || '');
            const keywords = normalize(card.getAttribute('data-title') || '');
            const category = normalize(card.getAttribute('data-category') || '');
            const fullText = `${title} ${desc} ${keywords} ${category}`;
            const matches = !query || fullText.includes(query) || terms.every((term) => fullText.includes(term));

            card.style.display = matches ? 'flex' : 'none';
            card.style.opacity = matches ? '1' : '0';
            card.style.transform = matches ? 'translateY(0)' : 'translateY(10px)';

            if (matches) {
                visibleCount += 1;
            }
        });

        const emptyState = document.getElementById('search-empty-state');
        if (emptyState) {
            emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    };

    searchInput.addEventListener('input', applySearch);
    applySearch();
});
