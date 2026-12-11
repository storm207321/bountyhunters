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

  function renderChapterCard(ch) {
    const boxesHtml = (ch.gfgBoxes || []).map(box => `
      <div class="bh-gfg-box">
        <h4>${esc(box.title)}</h4>
        <ul>${box.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
      </div>
    `).join('');

    const decadeHtml = (ch.decade || []).map(d => `
      <div class="bh-decade-item">
        <div class="bh-decade-year">${esc(d.year)}</div>
        <div style="color:#cbd5e1;font-size:0.9rem;line-height:1.6;">${esc(d.text)}</div>
      </div>
    `).join('');

    return `
      <article class="bh-chapter-card">
        <span class="bh-chapter-kicker">${esc(ch.num)}</span>
        <h2 class="bh-chapter-title">${esc(ch.title)}</h2>
        <p class="bh-chapter-prose">${esc(ch.prose)}</p>
        ${ch.diagram || ''}
        <div class="bh-gfg-grid">${boxesHtml}</div>
        <pre class="bh-code-slab"><code>${esc(ch.code || '')}</code></pre>
        <h3 style="color:#f8fafc;font-size:1.05rem;margin:20px 0 10px 0;">10-Year Bug Bounty & Security Research (2016–2026)</h3>
        <div class="bh-decade-list">${decadeHtml}</div>
      </article>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const allTopics = window.BH_TOPICS || [];
    const bountyBooks = allTopics.filter(t => t.track === 'BOUNTY' || ['11', '12', '13', '14'].includes(t.id));
    if (!bountyBooks.length) return;

    const targetHost =
      document.getElementById('bounty-vault-content') ||
      document.getElementById('bounty-dossier') ||
      document.querySelector('main');

    if (!targetHost) return;

    const mount = document.createElement('section');
    mount.id = 'bh-bounty-encyclopedia';
    mount.style.marginTop = '26px';
    targetHost.appendChild(mount);

    let activeBookIdx = 0;
    let activeChapterIdx = 0;
    let showAllChapters = false;
    let query = '';

    function renderVaultBooks() {
      const book = bountyBooks[activeBookIdx] || bountyBooks[0];
      const chapters = book.chapters || [];

      const bookTabsHtml = bountyBooks.map((b, idx) => `
        <button type="button" class="bh-toc-btn ${idx === activeBookIdx ? 'active' : ''}" data-book-idx="${idx}" style="flex:1 1 220px;">
          <span class="bh-toc-pages">VOLUME ${esc(b.id)} · 1,000 PAGES</span>
          ${esc(b.title)}
        </button>
      `).join('');

      const filteredChapters = chapters
        .map((ch, idx) => ({ ch, idx }))
        .filter(({ ch }) => {
          if (!query) return true;
          const hay = `${ch.num} ${ch.title} ${ch.prose} ${JSON.stringify(ch.gfgBoxes)} ${JSON.stringify(ch.decade)}`.toLowerCase();
          return hay.includes(query);
        });

      const tocHtml = filteredChapters.map(({ ch, idx }) => `
        <button type="button" class="bh-toc-btn ${!showAllChapters && idx === activeChapterIdx ? 'active' : ''}" data-bch-idx="${idx}">
          ${esc(ch.title)}
          <span class="bh-toc-pages">${esc(ch.num)}</span>
        </button>
      `).join('');

      const visible = showAllChapters
        ? filteredChapters.map(x => x.ch)
        : (chapters[activeChapterIdx] ? [chapters[activeChapterIdx]] : []);

      mount.innerHTML = `
        <div class="section-banner is-visible" style="margin-bottom:16px;">
          <span class="bh-chapter-kicker">CLASSIFIED BOUNTY HUNTER ARCHIVE · 4,000 PAGES TOTAL</span>
          <h2 style="margin:8px 0 6px 0;color:#f8fafc;font-size:1.55rem;">Bug Bounty Hunting Reference Volumes (2016–2026)</h2>
          <p style="margin:0 0 14px 0;color:#94a3b8;line-height:1.6;">Select any 1,000-page Bug Bounty volume below or open it in full-screen reader mode.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">${bookTabsHtml}</div>
        </div>

        <div class="bh-book-shell">
          <aside class="bh-book-toc">
            <div class="bh-toc-meta">
              <span>Volume ${esc(book.id)}</span>
              <span>1,000 Pages</span>
            </div>
            <input type="search" id="bh-bounty-search" class="bh-book-search" placeholder="Search payloads, OWASP, 2016–2026..." value="${esc(query)}" />
            <button type="button" id="bh-bounty-toggle-all" class="bh-toc-btn ${showAllChapters ? 'active' : ''}" style="width:100%;margin-bottom:8px;text-align:center;">
              ${showAllChapters ? 'Viewing All Chapters (Full Volume)' : 'Read Full 1,000-Page Volume'}
            </button>
            <a href="/topic.html?id=${esc(book.id)}" class="bh-toc-btn" style="display:block;text-align:center;text-decoration:none;margin-bottom:10px;">
              Open Dedicated Reader Page →
            </a>
            <div class="bh-toc-list">${tocHtml || '<div style="color:#94a3b8;font-size:0.85rem;">No matching chapters.</div>'}</div>
          </aside>

          <div class="bh-book-volume">
            ${visible.map(renderChapterCard).join('')}
            ${!showAllChapters ? `
              <div class="bh-book-pager">
                <button type="button" id="bh-bounty-prev" class="bh-toc-btn" ${activeChapterIdx === 0 ? 'disabled' : ''}>← Previous Chapter</button>
                <span style="color:#94a3b8;font-size:0.84rem;">Chapter ${activeChapterIdx + 1} of ${chapters.length}</span>
                <button type="button" id="bh-bounty-next" class="bh-toc-btn" ${activeChapterIdx >= chapters.length - 1 ? 'disabled' : ''}>Next Chapter →</button>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      mount.querySelectorAll('[data-book-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeBookIdx = Number(btn.dataset.bookIdx) || 0;
          activeChapterIdx = 0;
          showAllChapters = false;
          renderVaultBooks();
        });
      });

      const searchEl = document.getElementById('bh-bounty-search');
      if (searchEl) {
        searchEl.addEventListener('input', e => {
          query = e.target.value.toLowerCase().trim();
          renderVaultBooks();
          const restored = document.getElementById('bh-bounty-search');
          if (restored) {
            restored.focus();
            restored.setSelectionRange(restored.value.length, restored.value.length);
          }
        });
      }

      const toggleBtn = document.getElementById('bh-bounty-toggle-all');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          showAllChapters = !showAllChapters;
          renderVaultBooks();
        });
      }

      mount.querySelectorAll('[data-bch-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          showAllChapters = false;
          activeChapterIdx = Number(btn.dataset.bchIdx) || 0;
          renderVaultBooks();
        });
      });

      const prevBtn = document.getElementById('bh-bounty-prev');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (activeChapterIdx > 0) {
            activeChapterIdx -= 1;
            renderVaultBooks();
          }
        });
      }

      const nextBtn = document.getElementById('bh-bounty-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (activeChapterIdx < chapters.length - 1) {
            activeChapterIdx += 1;
            renderVaultBooks();
          }
        });
      }
    }

    renderVaultBooks();
  });
})();