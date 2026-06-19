// ============================================
// Carrossel da Home
// ============================================
function initCarousel() {
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.slide');
  const indicators = carousel.querySelectorAll('.indicator');
  const prevBtn = carousel.querySelector('.carousel-btn.prev');
  const nextBtn = carousel.querySelector('.carousel-btn.next');
  const total = slides.length;
  if (total === 0) return;

  let current = 0;
  let timer = null;
  const INTERVAL = 4000;

  function show(index) {
    current = (index + total) % total;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    indicators.forEach((ind, i) => ind.classList.toggle('active', i === current));
  }

  function next() { show(current + 1); }
  function prev() { show(current - 1); }

  function startAuto() {
    stopAuto();
    timer = setInterval(next, INTERVAL);
  }
  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  function restart() {
    stopAuto();
    startAuto();
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { next(); restart(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); restart(); });

  indicators.forEach((ind, i) => {
    ind.addEventListener('click', () => { show(i); restart(); });
  });

  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);

  show(0);
  startAuto();
}

// ============================================
// Filtro do Catálogo
// ============================================
function initCatalogFilter() {
  const searchInput = document.querySelector('#search');
  if (!searchInput) return;

  const genreSelect = document.querySelector('#genre-filter');
  const cards = document.querySelectorAll('.book-card');
  const emptyMsg = document.querySelector('.empty-msg');

  function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function applyFilters() {
    const query = normalize(searchInput.value.trim());
    const genre = genreSelect ? genreSelect.value : 'todos';
    let visible = 0;

    cards.forEach((card) => {
      const cardGenre = card.dataset.genre || '';
      const titleEl = card.querySelector('h3');
      const authorEl = card.querySelector('.author');
      const title = normalize(titleEl ? titleEl.textContent : '');
      const author = normalize(authorEl ? authorEl.textContent : '');

      const matchGenre = genre === 'todos' || cardGenre === genre;
      const matchQuery = query === '' || title.includes(query) || author.includes(query);

      const match = matchGenre && matchQuery;
      card.hidden = !match;
      if (match) visible++;
    });

    if (emptyMsg) emptyMsg.hidden = visible !== 0;
  }

  searchInput.addEventListener('input', applyFilters);
  if (genreSelect) genreSelect.addEventListener('change', applyFilters);

  applyFilters();
}

// ============================================
// Inicialização
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initCatalogFilter();
});
