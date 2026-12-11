(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('boot-loader');
    const bar = document.getElementById('boot-bar-fill');
    const pct = document.getElementById('boot-percent');

    const gate = window.BHCore.initPinGate({
      scope: 'site',
      overlayId: 'site-pin-overlay',
      inputsId: 'site-pin-inputs',
      titleId: 'site-pin-title',
      descId: 'site-pin-desc',
      feedbackId: 'site-pin-feedback',
      onSuccess: () => {
        window.location.href = '/home.html';
      }
    });

    let progress = 0;
    const timer = setInterval(async () => {
      progress = Math.min(100, progress + 5);
      if (bar) bar.style.width = `${progress}%`;
      if (pct) pct.textContent = `${progress}%`;

      if (progress >= 100) {
        clearInterval(timer);
        if (loader) loader.classList.add('hidden');
        try {
          const res = await fetch('/api/pin/status');
          const status = await res.json();
          if (status.site && status.site.unlocked) {
            window.location.href = '/home.html';
          } else {
            gate.open(Boolean(status.site && status.site.configured));
          }
        } catch {
          gate.open(false);
        }
      }
    }, 45);
  });
})();