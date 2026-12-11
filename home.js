(() => {
  'use strict';

  const STORAGE_KEY = 'bh_tactical_file_vault_v1';

  function esc(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 B';
    const units = ['B', 'KB', 'MB'];
    let idx = 0;
    let val = bytes;
    while (val >= 1024 && idx < units.length - 1) {
      val /= 1024;
      idx += 1;
    }
    return `${val.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
  }

  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 25)));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('bh-vault-file-input');
    const historyList = document.getElementById('bh-vault-history-list');
    const clearBtn = document.getElementById('bh-vault-clear-btn');
    const statusText = document.getElementById('bh-vault-status');

    if (!fileInput || !historyList) return;

    function renderHistory() {
      const items = loadHistory();
      if (!items.length) {
        historyList.innerHTML = '<div style="color:#94a3b8;font-size:0.84rem;padding:8px 0;">No uploaded or downloaded files logged yet. Upload any dossier, note, or payload file above.</div>';
        return;
      }

      historyList.innerHTML = items.map((item, idx) => [
        '<div class="vault-history-row">',
        '  <div>',
        `    <strong style="color:#f8fafc;">${esc(item.name)}</strong>`,
        `    <div style="color:#94a3b8;font-size:0.75rem;">${esc(item.sizeLabel)} · Uploaded: ${esc(item.uploadedAt)} · Downloads: ${Number(item.downloads || 0)}</div>`,
        '  </div>',
        '  <div style="display:flex;gap:6px;">',
        `    <button type="button" class="filter-pill" data-dl-idx="${idx}">Download</button>`,
        `    <button type="button" class="filter-pill" data-del-idx="${idx}">Remove</button>`,
        '  </div>',
        '</div>'
      ].join('')).join('');

      historyList.querySelectorAll('[data-dl-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.dlIdx);
          const list = loadHistory();
          const entry = list[i];
          if (!entry) return;
          entry.downloads = (entry.downloads || 0) + 1;
          entry.lastDownloadedAt = new Date().toLocaleString();
          saveHistory(list);

          const a = document.createElement('a');
          a.href = entry.dataUrl;
          a.download = entry.name;
          document.body.appendChild(a);
          a.click();
          a.remove();
          renderHistory();
        });
      });

      historyList.querySelectorAll('[data-del-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.delIdx);
          const list = loadHistory();
          list.splice(i, 1);
          saveHistory(list);
          renderHistory();
        });
      });
    }

    fileInput.addEventListener('change', () => {
      const files = Array.from(fileInput.files || []);
      if (!files.length) return;

      files.forEach(file => {
        if (file.size > 2 * 1024 * 1024) {
          if (statusText) statusText.textContent = `Skipped ${file.name} (exceeds 2 MB local vault limit).`;
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          const list = loadHistory();
          list.unshift({
            name: file.name,
            sizeLabel: formatBytes(file.size),
            uploadedAt: new Date().toLocaleString(),
            downloads: 0,
            dataUrl: String(reader.result || '')
          });
          saveHistory(list);
          if (statusText) statusText.textContent = `Archived "${file.name}" in Tactical File Vault.`;
          renderHistory();
        };
        reader.readAsDataURL(file);
      });

      fileInput.value = '';
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        saveHistory([]);
        if (statusText) statusText.textContent = 'File transfer history cleared.';
        renderHistory();
      });
    }

    renderHistory();
  });
})();