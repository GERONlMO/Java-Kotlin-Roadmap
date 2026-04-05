/**
 * app.js — Shared utilities: theme, progress, header injection
 * Loaded on every page via <script src="js/app.js">
 */

// ============================================================
// Storage key
// ============================================================
const STORAGE_KEY = 'jk-roadmap-v1';

function loadStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { theme: 'dark', completed: [] };
}

function saveStorage(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) {}
}

// ============================================================
// Theme
// ============================================================
const App = (() => {
  let _data = loadStorage();

  function getTheme() { return _data.theme || 'dark'; }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    // Update toggle button icon if present
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.title = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
  }

  function toggleTheme() {
    _data.theme = _data.theme === 'dark' ? 'light' : 'dark';
    saveStorage(_data);
    applyTheme(_data.theme);
  }

  // ============================================================
  // Progress
  // ============================================================
  function getCompleted() { return new Set(_data.completed || []); }

  function isComplete(chapterId) { return getCompleted().has(chapterId); }

  function markComplete(chapterId) {
    const set = getCompleted();
    set.add(chapterId);
    _data.completed = Array.from(set);
    saveStorage(_data);
    _emit('progress-changed', { chapterId, complete: true });
  }

  function markIncomplete(chapterId) {
    const set = getCompleted();
    set.delete(chapterId);
    _data.completed = Array.from(set);
    saveStorage(_data);
    _emit('progress-changed', { chapterId, complete: false });
  }

  function toggleComplete(chapterId) {
    if (isComplete(chapterId)) markIncomplete(chapterId);
    else markComplete(chapterId);
    return isComplete(chapterId);
  }

  function getProgress(chapters) {
    const completed = getCompleted();
    const total = chapters.length;
    const done = chapters.filter(c => completed.has(c.id)).length;
    return { total, done, percent: total ? Math.round((done / total) * 100) : 0 };
  }

  // ============================================================
  // Events
  // ============================================================
  const _listeners = {};
  function _emit(event, data) {
    (_listeners[event] || []).forEach(fn => fn(data));
  }
  function on(event, fn) {
    if (!_listeners[event]) _listeners[event] = [];
    _listeners[event].push(fn);
  }

  // ============================================================
  // Header injection
  // ============================================================
  function injectHeader() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const isActive = (page) => currentPage === page ? 'active' : '';

    const header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML = `
      <nav class="nav-inner">
        <a href="index.html" class="nav-logo">
          <span class="logo-icon">☕</span>
          Java & Kotlin Roadmap
        </a>
        <ul class="nav-links">
          <li><a href="index.html"    class="${isActive('index.html')}">Главная</a></li>
          <li><a href="graph.html"    class="${isActive('graph.html')}">Граф знаний</a></li>
          <li><a href="materials.html" class="${isActive('materials.html')}">Материалы</a></li>
        </ul>
        <div class="nav-spacer"></div>
        <div class="nav-actions">
          <button id="theme-toggle" class="btn-icon" title="Переключить тему" onclick="App.toggleTheme()">
            <span id="theme-icon">🌙</span>
          </button>
        </div>
      </nav>
    `;

    const firstChild = document.body.firstChild;
    document.body.insertBefore(header, firstChild);
  }

  function injectFooter() {
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
      <p>Java & Kotlin Roadmap — на основе матрицы компетенций</p>
    `;
    document.body.appendChild(footer);
  }

  function updateThemeIcon() {
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = getTheme() === 'dark' ? '🌙' : '☀️';
  }

  // ============================================================
  // Init
  // ============================================================
  function init() {
    applyTheme(getTheme());
    // Run after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        injectHeader();
        injectFooter();
        updateThemeIcon();
      });
    } else {
      injectHeader();
      injectFooter();
      updateThemeIcon();
    }
  }

  // ============================================================
  // Data helpers — read from preloaded globals (no fetch/CORS issues)
  // data/chapters-data.js sets window.__CHAPTERS__
  // data/graph-data.js    sets window.__GRAPH__
  // ============================================================
  async function fetchChapters() {
    if (!window.__CHAPTERS__) {
      console.error('window.__CHAPTERS__ not found. Make sure data/chapters-data.js is loaded.');
    }
    return window.__CHAPTERS__;
  }

  async function fetchGraph() {
    if (!window.__GRAPH__) {
      console.error('window.__GRAPH__ not found. Make sure data/graph-data.js is loaded.');
    }
    return window.__GRAPH__;
  }

  // ============================================================
  // Public API
  // ============================================================
  return {
    getTheme, toggleTheme, applyTheme,
    isComplete, markComplete, markIncomplete, toggleComplete, getCompleted, getProgress,
    on,
    fetchChapters, fetchGraph,
    init,
  };
})();

// Auto-init
App.init();

// Expose to window for inline onclick handlers
window.App = App;
