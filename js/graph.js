/**
 * graph.js — D3 v7 canvas-based force-directed knowledge graph
 */

(async function () {
  const container = document.getElementById('graph-main');
  const canvas    = document.getElementById('graph-canvas');
  const tooltip   = document.getElementById('graph-tooltip');
  const searchInput = document.getElementById('graph-search');

  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, dpr;

  // ── State ──────────────────────────────────────────────────
  let nodes = [], edges = [], categoryMap = {};
  let transform = { x: 0, y: 0, k: 1 };
  let hoveredNode = null;
  let highlightSet = null; // null = show all, Set = highlighted ids
  let simulation;
  let animFrameId;
  let isDragging = false;
  let dragNode = null;
  let dragStart = { x: 0, y: 0 };
  let panStart  = { x: 0, y: 0 };
  let isPanning = false;

  // ── Load data ──────────────────────────────────────────────
  const [graphData, chaptersData] = await Promise.all([
    App.fetchGraph(),
    App.fetchChapters(),
  ]);

  // Build lookup maps
  categoryMap = Object.fromEntries(chaptersData.categories.map(c => [c.id, c]));
  const chapterMap = Object.fromEntries(chaptersData.chapters.map(c => [c.id, c]));

  // Merge chapter info into nodes
  nodes = graphData.nodes.map(n => ({
    ...n,
    color: categoryMap[n.categoryId]?.color || '#89b4fa',
    chapter: chapterMap[n.id],
    completed: App.isComplete(n.id),
  }));

  edges = graphData.edges.map(e => ({ ...e }));

  // ── Canvas resize ──────────────────────────────────────────
  function resize() {
    dpr    = window.devicePixelRatio || 1;
    width  = container.clientWidth;
    height = container.clientHeight;
    canvas.width  = width  * dpr;
    canvas.height = height * dpr;
    canvas.style.width  = width  + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    if (simulation) simulation.restart();
  }

  // ── D3 force simulation ────────────────────────────────────
  function buildSimulation() {
    simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(edges)
        .id(d => d.id)
        .distance(d => 80 + (1 - d.strength) * 60)
        .strength(d => d.strength * 0.4)
      )
      .force('charge', d3.forceManyBody().strength(d => -120 - d.weight * 30))
      .force('center', d3.forceCenter(width / 2, height / 2).strength(0.05))
      .force('collide', d3.forceCollide().radius(d => nodeRadius(d) + 8))
      .alphaDecay(0.015)
      .on('tick', draw);
  }

  function nodeRadius(d) { return 5 + d.weight * 3; }

  // ── Drawing ────────────────────────────────────────────────
  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(transform.x, transform.y);
    ctx.scale(transform.k, transform.k);

    // Draw edges
    edges.forEach(e => {
      if (!e.source.x) return;
      const srcId  = e.source.id;
      const tgtId  = e.target.id;
      const dimmed = highlightSet && !highlightSet.has(srcId) && !highlightSet.has(tgtId);
      ctx.beginPath();
      ctx.moveTo(e.source.x, e.source.y);
      ctx.lineTo(e.target.x, e.target.y);
      ctx.strokeStyle = dimmed ? 'rgba(69,71,90,0.15)' : `rgba(69,71,90,${0.2 + e.strength * 0.4})`;
      ctx.lineWidth   = e.strength;
      ctx.stroke();
    });

    // Draw nodes
    nodes.forEach(n => {
      if (!n.x) return;
      const r      = nodeRadius(n);
      const dimmed = highlightSet && !highlightSet.has(n.id);
      const hovered = n === hoveredNode;

      ctx.beginPath();
      ctx.arc(n.x, n.y, hovered ? r + 3 : r, 0, Math.PI * 2);

      if (dimmed) {
        ctx.fillStyle = 'rgba(49,50,68,0.3)';
        ctx.fill();
      } else if (n.completed) {
        ctx.fillStyle = n.color;
        ctx.fill();
        // Checkmark ring
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = hexToRgba(n.color, 0.15);
        ctx.fill();
        ctx.strokeStyle = n.color;
        ctx.lineWidth = hovered ? 2.5 : 1.5;
        ctx.stroke();
      }

      // Label (show if large or hovered)
      if ((!dimmed && n.weight >= 4) || hovered) {
        const label = n.label;
        ctx.font = `${hovered ? 600 : 400} ${11 / transform.k > 13 ? 13 : 11}px Inter, sans-serif`;
        ctx.fillStyle = dimmed ? 'rgba(108,112,134,0.5)' : 'rgba(205,214,244,0.9)';
        ctx.textAlign = 'center';
        ctx.fillText(label, n.x, n.y + r + 12 / transform.k);
      }
    });

    ctx.restore();
  }

  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // ── Interaction helpers ────────────────────────────────────
  function screenToWorld(sx, sy) {
    return {
      x: (sx - transform.x) / transform.k,
      y: (sy - transform.y) / transform.k,
    };
  }

  function findNodeAt(sx, sy) {
    const { x, y } = screenToWorld(sx, sy);
    let closest = null, minD2 = Infinity;
    nodes.forEach(n => {
      if (!n.x) return;
      const r  = nodeRadius(n) + 6;
      const d2 = (n.x - x) ** 2 + (n.y - y) ** 2;
      if (d2 < r * r && d2 < minD2) { minD2 = d2; closest = n; }
    });
    return closest;
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    if (e.touches) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  // ── Mouse/Touch events ─────────────────────────────────────
  canvas.addEventListener('mousemove', e => {
    const pos  = getPos(e);
    const node = findNodeAt(pos.x, pos.y);

    if (isPanning) {
      transform.x = panStart.x + (pos.x - dragStart.x);
      transform.y = panStart.y + (pos.y - dragStart.y);
      draw();
      return;
    }

    if (dragNode) {
      const world = screenToWorld(pos.x, pos.y);
      dragNode.fx = world.x;
      dragNode.fy = world.y;
      simulation.alpha(0.2).restart();
      return;
    }

    if (node !== hoveredNode) {
      hoveredNode = node;
      canvas.style.cursor = node ? 'pointer' : 'grab';
      draw();
    }

    // Tooltip
    if (node) {
      const rect = canvas.getBoundingClientRect();
      showTooltip(node, e.clientX - rect.left, e.clientY - rect.top);
    } else {
      hideTooltip();
    }
  });

  canvas.addEventListener('mousedown', e => {
    const pos  = getPos(e);
    const node = findNodeAt(pos.x, pos.y);
    dragStart  = { x: pos.x, y: pos.y };

    if (node) {
      dragNode = node;
      dragNode.fx = dragNode.x;
      dragNode.fy = dragNode.y;
      isDragging = true;
    } else {
      isPanning  = true;
      panStart   = { x: transform.x, y: transform.y };
    }
  });

  window.addEventListener('mouseup', e => {
    if (dragNode) {
      dragNode.fx = null;
      dragNode.fy = null;
      dragNode = null;
      isDragging = false;
    }
    isPanning = false;
  });

  canvas.addEventListener('click', e => {
    if (isDragging) return;
    const pos  = getPos(e);
    const node = findNodeAt(pos.x, pos.y);
    if (node) {
      window.location.href = `chapter.html?id=${node.id}`;
    }
  });

  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    const pos   = getPos(e);
    const delta = e.deltaY > 0 ? 0.85 : 1.15;
    const newK  = Math.max(0.2, Math.min(4, transform.k * delta));
    transform.x = pos.x - (pos.x - transform.x) * (newK / transform.k);
    transform.y = pos.y - (pos.y - transform.y) * (newK / transform.k);
    transform.k = newK;
    draw();
  }, { passive: false });

  // ── Tooltip ────────────────────────────────────────────────
  function showTooltip(node, x, y) {
    const cat = categoryMap[node.categoryId];
    tooltip.querySelector('.tooltip-title').textContent    = node.chapter?.title || node.label;
    tooltip.querySelector('.tooltip-category').textContent = cat?.label || node.categoryId;
    const statusEl = tooltip.querySelector('.tooltip-status');
    if (node.completed) {
      statusEl.textContent = '✓ Изучено';
      statusEl.className   = 'tooltip-status done';
    } else {
      statusEl.textContent = '○ Не изучено';
      statusEl.className   = 'tooltip-status todo';
    }

    const W = tooltip.offsetWidth  || 220;
    const H = tooltip.offsetHeight || 80;
    const cW = canvas.clientWidth;
    const cH = canvas.clientHeight;
    let tx = x + 16, ty = y - 10;
    if (tx + W > cW) tx = x - W - 8;
    if (ty + H > cH) ty = cH - H - 8;
    tooltip.style.left = tx + 'px';
    tooltip.style.top  = ty + 'px';
    tooltip.classList.add('visible');
  }

  function hideTooltip() {
    tooltip.classList.remove('visible');
  }

  // ── Sidebar legend ─────────────────────────────────────────
  function buildLegend() {
    const legend = document.getElementById('graph-legend');
    if (!legend) return;
    legend.innerHTML = '';
    chaptersData.categories.forEach(cat => {
      const item = document.createElement('div');
      item.className   = 'legend-item';
      item.dataset.cat = cat.id;
      item.innerHTML   = `<span class="legend-dot" style="background:${cat.color}"></span>${cat.label}`;
      item.addEventListener('click', () => {
        const active = item.classList.toggle('active');
        // Toggle category filter
        if (active) {
          highlightSet = highlightSet || new Set();
          nodes.filter(n => n.categoryId === cat.id).forEach(n => highlightSet.add(n.id));
        } else {
          // Re-compute
          const activeItems = legend.querySelectorAll('.legend-item.active');
          if (activeItems.length === 0) {
            highlightSet = null;
          } else {
            highlightSet = new Set();
            activeItems.forEach(el => {
              nodes.filter(n => n.categoryId === el.dataset.cat).forEach(n => highlightSet.add(n.id));
            });
          }
        }
        draw();
      });
      legend.appendChild(item);
    });
  }

  // ── Stats ──────────────────────────────────────────────────
  function updateStats() {
    const totalEl     = document.getElementById('stat-total');
    const completedEl = document.getElementById('stat-completed');
    const linksEl     = document.getElementById('stat-links');
    if (totalEl)     totalEl.textContent     = nodes.length;
    if (completedEl) completedEl.textContent = nodes.filter(n => n.completed).length;
    if (linksEl)     linksEl.textContent     = edges.length;
  }

  // ── Graph controls ─────────────────────────────────────────
  document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
    transform.k = Math.min(4, transform.k * 1.2);
    draw();
  });

  document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
    transform.k = Math.max(0.2, transform.k * 0.8);
    draw();
  });

  document.getElementById('btn-reset')?.addEventListener('click', () => {
    transform = { x: 0, y: 0, k: 1 };
    draw();
  });

  // ── Search ─────────────────────────────────────────────────
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) {
        highlightSet = null;
      } else {
        highlightSet = new Set(
          nodes
            .filter(n => n.label.toLowerCase().includes(q) || n.chapter?.title?.toLowerCase().includes(q))
            .map(n => n.id)
        );
      }
      draw();
    });
  }

  // ── Progress listener ──────────────────────────────────────
  App.on('progress-changed', ({ chapterId, complete }) => {
    const node = nodes.find(n => n.id === chapterId);
    if (node) node.completed = complete;
    updateStats();
    draw();
  });

  // ── Init ───────────────────────────────────────────────────
  window.addEventListener('resize', () => { resize(); if (simulation) simulation.alpha(0.1).restart(); });
  resize();
  buildLegend();
  buildSimulation();
  updateStats();
})();
