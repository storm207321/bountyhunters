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
    const params = new URLSearchParams(window.location.search);
    const hashId = window.location.hash ? window.location.hash.replace('#', '') : '';
    let storedId = '';
    try {
      storedId = sessionStorage.getItem('bh_selected_topic') || '';
    } catch {
      storedId = '';
    }

    const raw = (params.get('id') || params.get('topic') || hashId || storedId || '01').toLowerCase().trim();
    const map = window.BH_TOPIC_MAP || {};
    const allDashboard = window.BH_TOPICS || [];
    const topic = map[raw] || allDashboard[0];

    let host =
      document.getElementById('topic-detail-root') ||
      document.getElementById('topic-content') ||
      document.querySelector('main');

    if (!host) {
      host = document.createElement('main');
      host.className = 'tactical-main';
      document.body.appendChild(host);
    }

    const switcher = document.getElementById('topic-quick-switcher');
    if (switcher && allDashboard.length) {
      switcher.innerHTML = allDashboard.map(item => {
        const activeClass = topic && item.id === topic.id ? 'active' : '';
        return `<a href="/topic.html?id=${esc(item.id)}" class="topic-switch-pill ${activeClass}">${esc(item.id)} · ${esc(item.track)}</a>`;
      }).join('');
    }

    if (topic && window.BHBookReader) {
      window.BHBookReader.mountReader(host, [topic], {
        showBackButton: true
      });
    }
  });
})();