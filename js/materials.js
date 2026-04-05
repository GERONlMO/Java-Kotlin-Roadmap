/**
 * materials.js — Accordion catalog with progress tracking
 */

(async function () {
  const root      = document.getElementById('materials-root');
  const searchEl  = document.getElementById('materials-search');
  const totalEl   = document.getElementById('stat-total');
  const doneEl    = document.getElementById('stat-done');
  const barEl     = document.getElementById('progress-fill');

  if (!root) return;

  // ── Load data ──────────────────────────────────────────────
  const data = await App.fetchChapters();
  const { categories, chapters } = data;

  // Group chapters by category
  const byCategory = {};
  categories.forEach(cat => { byCategory[cat.id] = []; });
  chapters.forEach(ch  => { if (byCategory[ch.categoryId]) byCategory[ch.categoryId].push(ch); });
  // Sort within each category by order
  Object.values(byCategory).forEach(arr => arr.sort((a, b) => a.order - b.order));

  // ── Render ─────────────────────────────────────────────────
  function getLevelBadge(ch) {
    const maxLevel = ch.levels?.length || 1;
    const labels   = ['', 'Junior', 'Middle', 'Senior', 'Senior+'];
    return `<span class="badge badge-level-${Math.min(maxLevel, 4)}">${labels[Math.min(maxLevel, 4)]}</span>`;
  }

  function getTrackBadge(ch) {
    if (ch.track === 'java')   return `<span class="badge badge-java">Java</span>`;
    if (ch.track === 'kotlin') return `<span class="badge badge-kotlin">Kotlin</span>`;
    return `<span class="badge badge-both">Java + Kotlin</span>`;
  }

  function renderAccordion(catsToRender = categories) {
    root.innerHTML = '';

    catsToRender.forEach(cat => {
      const chs = byCategory[cat.id] || [];
      if (chs.length === 0) return;

      const completed  = chs.filter(ch => App.isComplete(ch.id)).length;
      const pct        = chs.length ? Math.round((completed / chs.length) * 100) : 0;

      const item = document.createElement('div');
      item.className      = 'accordion-item';
      item.dataset.catId  = cat.id;

      item.innerHTML = `
        <div class="accordion-header">
          <span class="accordion-color-dot" style="background:${cat.color}"></span>
          <span class="accordion-title">${cat.label}</span>
          <span class="accordion-progress-mini">
            <span id="cat-done-${cat.id}">${completed}</span>/<span>${chs.length}</span>
          </span>
          <svg class="accordion-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="4 6 8 10 12 6"/>
          </svg>
        </div>
        <div class="accordion-body">
          <div class="accordion-content" id="cat-content-${cat.id}"></div>
        </div>
      `;

      // Populate chapter rows
      const content = item.querySelector('.accordion-content');
      chs.forEach(ch => {
        const done = App.isComplete(ch.id);
        const row  = document.createElement('a');
        row.href      = `chapter.html?id=${ch.id}`;
        row.className = `chapter-row${done ? ' completed' : ''}`;
        row.dataset.chId = ch.id;
        row.innerHTML = `
          <span class="chapter-row-check${done ? ' checked' : ''}" data-ch-id="${ch.id}">
            ${done ? '<svg width="10" height="8" viewBox="0 0 10 8" fill="none"><polyline points="1 4 4 7 9 1" stroke="#1e1e2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}
          </span>
          <span class="chapter-row-title">${ch.title}</span>
          <span class="chapter-row-subtitle font-mono">${ch.subtitle}</span>
          ${getTrackBadge(ch)}
          <span class="chapter-row-level">${getLevelBadge(ch)}</span>
        `;

        // Checkbox click (prevent navigation)
        row.querySelector('.chapter-row-check').addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          const nowDone = App.toggleComplete(ch.id);
          updateRow(row, ch.id, nowDone);
          updateCatCount(cat.id);
          updateGlobalStats();
        });

        content.appendChild(row);
      });

      // Toggle accordion
      item.querySelector('.accordion-header').addEventListener('click', () => {
        item.classList.toggle('open');
      });

      root.appendChild(item);
    });
  }

  function updateRow(rowEl, chId, done) {
    const check = rowEl.querySelector('.chapter-row-check');
    if (done) {
      rowEl.classList.add('completed');
      check.classList.add('checked');
      check.innerHTML = '<svg width="10" height="8" viewBox="0 0 10 8" fill="none"><polyline points="1 4 4 7 9 1" stroke="#1e1e2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    } else {
      rowEl.classList.remove('completed');
      check.classList.remove('checked');
      check.innerHTML = '';
    }
  }

  function updateCatCount(catId) {
    const chs    = byCategory[catId] || [];
    const done   = chs.filter(ch => App.isComplete(ch.id)).length;
    const el     = document.getElementById(`cat-done-${catId}`);
    if (el) el.textContent = done;
  }

  function updateGlobalStats() {
    const total = chapters.length;
    const done  = chapters.filter(ch => App.isComplete(ch.id)).length;
    if (totalEl) totalEl.textContent = total;
    if (doneEl)  doneEl.textContent  = done;
    if (barEl)   barEl.style.width   = (total ? Math.round((done / total) * 100) : 0) + '%';
  }

  // ── Search ─────────────────────────────────────────────────
  if (searchEl) {
    searchEl.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) {
        // Show all
        root.querySelectorAll('.accordion-item').forEach(item => {
          item.style.display = '';
          item.querySelectorAll('.chapter-row').forEach(row => { row.style.display = ''; });
        });
        return;
      }

      root.querySelectorAll('.accordion-item').forEach(item => {
        let anyVisible = false;
        item.querySelectorAll('.chapter-row').forEach(row => {
          const title    = row.querySelector('.chapter-row-title')?.textContent.toLowerCase() || '';
          const subtitle = row.querySelector('.chapter-row-subtitle')?.textContent.toLowerCase() || '';
          const match    = title.includes(q) || subtitle.includes(q);
          row.style.display = match ? '' : 'none';
          if (match) anyVisible = true;
        });
        item.style.display = anyVisible ? '' : 'none';
        if (anyVisible) item.classList.add('open');
      });
    });
  }

  // ── Progress sync ──────────────────────────────────────────
  App.on('progress-changed', ({ chapterId, complete }) => {
    const row = root.querySelector(`.chapter-row[data-ch-id="${chapterId}"]`);
    if (row) updateRow(row, chapterId, complete);
  });

  // ── Init ───────────────────────────────────────────────────
  renderAccordion();
  updateGlobalStats();
})();
