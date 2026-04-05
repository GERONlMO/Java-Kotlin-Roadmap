/**
 * chapter.js — Chapter detail page renderer
 */

(async function () {
  const root = document.getElementById('chapter-root');
  if (!root) return;

  function renderNotFound() {
    root.innerHTML = `
      <div class="page-container">
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <div class="empty-state-title">Глава не найдена</div>
          <div class="empty-state-desc">Проверьте URL или вернитесь к <a href="materials.html">каталогу материалов</a></div>
        </div>
      </div>
    `;
  }

  const params    = new URLSearchParams(window.location.search);
  const chapterId = params.get('id');

  if (!chapterId) { renderNotFound(); return; }

  const data = await App.fetchChapters();
  const { categories, chapters } = data;
  const chapter = chapters.find(c => c.id === chapterId);

  if (!chapter) { renderNotFound(); return; }

  const category   = categories.find(c => c.id === chapter.categoryId);
  const catChapters = chapters
    .filter(c => c.categoryId === chapter.categoryId)
    .sort((a, b) => a.order - b.order);
  const idx        = catChapters.findIndex(c => c.id === chapterId);
  const prev       = catChapters[idx - 1] || null;
  const next       = catChapters[idx + 1] || null;

  // Related chapters (from prerequisite edges in graph.json, or same category)
  const related = chapters
    .filter(c => chapter.prerequisites?.includes(c.id) && c.id !== chapterId)
    .slice(0, 5);

  // ── Track badge ────────────────────────────────────────────
  function trackBadge(track) {
    if (track === 'java')   return `<span class="badge badge-java">Java</span>`;
    if (track === 'kotlin') return `<span class="badge badge-kotlin">Kotlin</span>`;
    return `<span class="badge badge-both">Java + Kotlin</span>`;
  }

  // ── Resource icon ──────────────────────────────────────────
  function resourceIcon(type) {
    const map = { book: '📚', video: '🎬', article: '📄', course: '🎓', docs: '📖' };
    return map[type] || '🔗';
  }

  // ── Level tab content ──────────────────────────────────────
  function renderLevel(lvl) {
    const required = (lvl.required || []).map(s =>
      `<li class="skill-item"><span class="skill-bullet"></span>${s}</li>`
    ).join('');
    const optional = (lvl.optional || []).map(s =>
      `<li class="skill-item optional"><span class="skill-bullet"></span>${s}</li>`
    ).join('');

    return `
      <div class="skills-section">
        <div class="skills-section-title">
          <span style="color:var(--accent-blue)">■</span> Обязательно
        </div>
        <ul class="skills-list">${required || '<li class="skill-item"><span class="skill-bullet"></span>—</li>'}</ul>
      </div>
      ${optional ? `
      <div class="skills-section">
        <div class="skills-section-title">
          <span style="color:var(--text-muted)">□</span> Желательно
        </div>
        <ul class="skills-list">${optional}</ul>
      </div>` : ''}
    `;
  }

  // ── Resources ──────────────────────────────────────────────
  function renderResources(resources) {
    if (!resources?.length) return '';
    const items = resources.map(r => {
      const inner = `
        <span class="resource-type-icon">${resourceIcon(r.type)}</span>
        <span class="resource-title">${r.title}</span>
        ${r.url ? '<span style="color:var(--text-muted);font-size:.75rem">→</span>' : ''}
      `;
      return r.url
        ? `<a class="resource-item" href="${r.url}" target="_blank" rel="noopener">${inner}</a>`
        : `<div class="resource-item">${inner}</div>`;
    }).join('');
    return `
      <div class="skills-section" style="margin-top:32px">
        <div class="skills-section-title">
          <span style="color:var(--accent-peach)">■</span> Как прокачать
        </div>
        <div class="resources-list">${items}</div>
      </div>
    `;
  }

  // ── Render level tabs ──────────────────────────────────────
  function renderTabs(levels) {
    const tabBtns = levels.map((lvl, i) =>
      `<button class="level-tab${i === 0 ? ' active' : ''}" data-idx="${i}">Уровень ${lvl.level}</button>`
    ).join('');

    const tabContents = levels.map((lvl, i) =>
      `<div class="level-content${i === 0 ? ' active' : ''}" data-idx="${i}">${renderLevel(lvl)}</div>`
    ).join('');

    return `
      <div class="level-tabs" id="level-tabs">${tabBtns}</div>
      <div id="level-contents">${tabContents}</div>
    `;
  }

  // ── Related sidebar ────────────────────────────────────────
  function renderRelated() {
    if (!related.length) return '';
    const items = related.map(c => {
      const cat = categories.find(x => x.id === c.categoryId);
      return `
        <li class="related-item">
          <a href="chapter.html?id=${c.id}">
            <span class="level-dot" style="background:${cat?.color || '#89b4fa'}"></span>
            ${c.title}
          </a>
        </li>
      `;
    }).join('');
    return `
      <div class="sidebar-card">
        <div class="sidebar-card-title">Предварительно изучите</div>
        <ul class="related-list">${items}</ul>
      </div>
    `;
  }

  // ── Category siblings sidebar ──────────────────────────────
  function renderSiblings() {
    const siblings = catChapters.filter(c => c.id !== chapterId);
    if (!siblings.length) return '';
    const items = siblings.map(c => `
      <li class="related-item">
        <a href="chapter.html?id=${c.id}">
          <span class="level-dot" style="background:${category?.color || '#89b4fa'}"></span>
          ${c.title}
        </a>
      </li>
    `).join('');
    return `
      <div class="sidebar-card">
        <div class="sidebar-card-title">В этой категории</div>
        <ul class="related-list">${items}</ul>
      </div>
    `;
  }

  // ── Nav ────────────────────────────────────────────────────
  function renderNav() {
    return `
      <nav class="chapter-nav">
        ${prev
          ? `<a class="chapter-nav-btn prev" href="chapter.html?id=${prev.id}">
               ← <div><span class="chapter-nav-label">Предыдущее</span>${prev.title}</div>
             </a>`
          : '<span></span>'}
        ${next
          ? `<a class="chapter-nav-btn next" href="chapter.html?id=${next.id}">
               <div><span class="chapter-nav-label">Следующее</span>${next.title}</div> →
             </a>`
          : ''}
      </nav>
    `;
  }

  // ── Complete button state ──────────────────────────────────
  function syncCompleteBtn() {
    const btn = document.getElementById('complete-btn');
    if (!btn) return;
    const done = App.isComplete(chapterId);
    btn.className = `chapter-complete-btn${done ? ' done' : ''}`;
    btn.innerHTML = done
      ? `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polyline points="3 8 7 12 13 4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg> Изучено`
      : `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2"/></svg> Отметить как изученное`;
  }

  // ── Full render ────────────────────────────────────────────
  const isDone = App.isComplete(chapterId);

  root.innerHTML = `
    <div class="chapter-layout">
      <article class="chapter-main">
        <nav class="breadcrumb">
          <a href="index.html">Главная</a>
          <span class="breadcrumb-sep">/</span>
          <a href="materials.html">Материалы</a>
          <span class="breadcrumb-sep">/</span>
          <a href="materials.html">${category?.label || ''}</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">${chapter.title}</span>
        </nav>

        <header class="chapter-header">
          <div class="chapter-meta">
            <span class="badge" style="background:${category?.color}22;color:${category?.color}">
              ${category?.label || ''}
            </span>
            ${trackBadge(chapter.track)}
            <span class="badge badge-level-${Math.min(chapter.levels?.length || 1, 4)}">
              ${chapter.levels?.length || 1} ${chapter.levels?.length === 1 ? 'уровень' : chapter.levels?.length <= 4 ? 'уровня' : 'уровней'}
            </span>
          </div>

          <h1 class="chapter-title">${chapter.title}</h1>
          <p class="chapter-subtitle">${chapter.subtitle}</p>

          <button class="chapter-complete-btn${isDone ? ' done' : ''}" id="complete-btn">
            ${isDone
              ? `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polyline points="3 8 7 12 13 4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg> Изучено`
              : `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2"/></svg> Отметить как изученное`}
          </button>
        </header>

        ${renderTabs(chapter.levels || [])}
        ${renderResources(chapter.resources)}
        ${renderNav()}
      </article>

      <aside class="chapter-sidebar">
        ${renderRelated()}
        ${renderSiblings()}
      </aside>
    </div>
  `;

  // ── Tab switching ──────────────────────────────────────────
  document.getElementById('level-tabs')?.addEventListener('click', e => {
    const btn = e.target.closest('.level-tab');
    if (!btn) return;
    const idx = btn.dataset.idx;
    document.querySelectorAll('.level-tab').forEach(b => b.classList.toggle('active', b.dataset.idx === idx));
    document.querySelectorAll('.level-content').forEach(c => c.classList.toggle('active', c.dataset.idx === idx));
  });

  // ── Complete btn ───────────────────────────────────────────
  document.getElementById('complete-btn')?.addEventListener('click', () => {
    App.toggleComplete(chapterId);
    syncCompleteBtn();
  });

  // ── Page title ─────────────────────────────────────────────
  document.title = `${chapter.title} — Java & Kotlin Roadmap`;
})();
