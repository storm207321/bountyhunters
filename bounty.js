(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', async () => {
    const vaultHost = document.getElementById('bounty-vault-content');
    const books = window.BH_BOUNTY_TOPICS || [];

    function unlockVault() {
      if (!vaultHost) return;
      vaultHost.style.display = 'block';
      if (books.length && window.BHBookReader) {
        window.BHBookReader.mountReader(vaultHost, books, {
          kicker: 'CLASSIFIED BOUNTY VAULT · 6 VOLUMES · 6,000 PAGES',
          heading: 'Bug Bounty Hunting Reference Encyclopedia (2016–2026)',
          showBackButton: false
        });
      }
    }

    const pinGate = window.BHCore.initPinGate({
      scope: 'bounty',
      overlayId: 'bounty-pin-overlay',
      inputsId: 'bounty-pin-inputs',
      titleId: 'bounty-pin-title',
      descId: 'bounty-pin-desc',
      feedbackId: 'bounty-pin-feedback',
      onSuccess: unlockVault
    });

    try {
      const res = await fetch('/api/pin/status');
      const status = await res.json();
      if (status.bounty && status.bounty.unlocked) {
        unlockVault();
      } else {
        pinGate.open(Boolean(status.bounty && status.bounty.configured));
      }
    } catch {
      pinGate.open(false);
    }
  });
})();