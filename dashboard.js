(() => {
  'use strict';

  function esc(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('modules-grid');
    const filterWrap = document.getElementById('track-filters');
    const readerPanel = document.getElementById('dashboard-reader-panel');
    const topics = window.BH_TOPICS || [];
    if (!grid) return;

    let activeTrack = 'ALL';
    let selectedTopicId = '';

    function openInlineBook(topicId, shouldScroll = true) {
      const target = topics.find(t => t.id === topicId) || topics[0];
      if (!target || !readerPanel || !window.BHBookReader) return;

      selectedTopicId = target.id;
      try {
        sessionStorage.setItem('bh_selected_topic', target.id);
      } catch {
        // Ignore storage limits
      }

      grid.querySelectorAll('.dossier-card').forEach(card => {
        card.classList.toggle('active-topic-card', card.dataset.cardId === target.id);
      });

      window.BHBookReader.mountReader(readerPanel, [target], {
        kicker: `ACTIVE DASHBOARD BOOK · MODULE ${target.id} · ${target.track} · 10 PAGES`,
        showBackButton: false
      });

      if (shouldScroll) {
        readerPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function renderGrid() {
      const list = activeTrack === 'ALL'
        ? topics
        : topics.filter(t => t.track === activeTrack);

      if (!list.length) {
        grid.innerHTML = '<div class="section-banner">No topics found for this filter.</div>';
        return;
      }

      grid.innerHTML = list.map(t => {
        const previewItems = (t.axioms || []).slice(0, 2).map(a => `<li>${esc(a)}</li>`).join('');
        const milestone = t.decade && t.decade.length ? t.decade[t.decade.length - 1].text : '';
        const isSelected = t.id === selectedTopicId ? 'active-topic-card' : '';

        return [
          `<article class="dossier-card ${isSelected}" data-card-id="${esc(t.id)}">`,
          '  <div>',
          `    <span class="bh-chapter-kicker">MODULE ${esc(t.id)} · ${esc(t.track)} · 10 PAGES</span>`,
          `    <h3>${esc(t.title)}</h3>`,
          `    <p>${esc(t.summary)}</p>`,
          '    <ul class="card-preview-list">',
          previewItems,
          milestone ? `<li><strong>2026 Research:</strong> ${esc(milestone)}</li>` : '',
          '    </ul>',
          '  </div>',
          '  <div class="card-actions-row">',
          `    <button type="button" class="tactical-cta" data-read-inline="${esc(t.id)}">Read 10-Page Book</button>`,
          `    <a href="/topic.html?id=${esc(t.id)}" class="tactical-cta-secondary">Full Screen →</a>`,
          '  </div>',
          '</article>'
        ].join('');
      }).join('');

      grid.querySelectorAll('[data-read-inline]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          openInlineBook(btn.dataset.readInline, true);
        });
      });

      grid.querySelectorAll('.dossier-card').forEach(card => {
        card.addEventListener('click', e => {
          if (e.target.closest('a')) return;
          openInlineBook(card.dataset.cardId, true);
        });
      });
    }

    if (filterWrap) {
      filterWrap.querySelectorAll('[data-track]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeTrack = btn.dataset.track || 'ALL';
          filterWrap.querySelectorAll('[data-track]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderGrid();
        });
      });
    }

    renderGrid();
    if (topics.length) {
      openInlineBook(topics[0].id, false);
    }
  });
})();