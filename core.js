(() => {
  'use strict';

  const ASSASSIN_EMBLEM_SVG = [
    '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <defs>',
    '    <linearGradient id="bhHood" x1="0" y1="0" x2="0" y2="1">',
    '      <stop offset="0%" stop-color="#272d3d"/>',
    '      <stop offset="55%" stop-color="#11141d"/>',
    '      <stop offset="100%" stop-color="#06070a"/>',
    '    </linearGradient>',
    '    <linearGradient id="bhCrimson" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#fb7185"/>',
    '      <stop offset="50%" stop-color="#e11d48"/>',
    '      <stop offset="100%" stop-color="#881337"/>',
    '    </linearGradient>',
    '  </defs>',
    '  <polygon points="100,8 184,54 184,146 100,192 16,146 16,54" fill="#090b10" stroke="url(#bhCrimson)" stroke-width="3.5"/>',
    '  <path d="M100 22 L160 148 L128 174 L100 156 L72 174 L40 148 Z" fill="url(#bhHood)" stroke="#334155" stroke-width="2"/>',
    '  <path d="M100 46 L140 134 L100 116 L60 134 Z" fill="#040507"/>',
    '  <polygon points="73,97 93,105 76,108" fill="#e11d48"/>',
    '  <polygon points="127,97 107,105 124,108" fill="#e11d48"/>',
    '  <polygon points="100,124 106,152 100,166 94,152" fill="#e11d48"/>',
    '</svg>'
  ].join('');

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function injectGlobalAssassinLoop() {
    if (document.getElementById('global-assassin-backdrop')) return;
    const backdrop = document.createElement('div');
    backdrop.id = 'global-assassin-backdrop';
    backdrop.className = 'global-assassin-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = [
      '<div class="ambient-reactor">',
      '  <div class="orbit-ring orbit-outer"></div>',
      '  <div class="orbit-ring orbit-inner"></div>',
      '  <div class="radar-beam"></div>',
      '  <div class="assassin-operative">',
      '    <div class="emblem-mount" data-size="220"></div>',
      '    <div class="shadow-aura"></div>',
      '  </div>',
      '</div>'
    ].join('');
    document.body.prepend(backdrop);
  }

  function mountEmblems(root = document) {
    root.querySelectorAll('.emblem-mount').forEach(el => {
      const px = Number(el.dataset.size) || 44;
      el.style.width = `${px}px`;
      el.style.height = `${px}px`;
      el.innerHTML = ASSASSIN_EMBLEM_SVG;
    });
  }

  async function hydrateGoogleAuth() {
    const slot = document.getElementById('google-auth-slot');
    if (!slot) return;

    try {
      const res = await fetch('/api/auth/me');
      if (!res.ok) return;
      const { user } = await res.json();
      if (!user) return;

      slot.innerHTML = [
        '<div class="oauth-user-chip">',
        user.picture ? `<img src="${escapeHtml(user.picture)}" alt="" />` : '',
        `<span>${escapeHtml(user.name)}</span>`,
        '<button type="button" id="bh-logout-btn" class="oauth-logout-btn">LOGOUT</button>',
        '</div>'
      ].join('');

      const logoutBtn = document.getElementById('bh-logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
          await fetch('/api/auth/logout', { method: 'POST' });
          window.location.reload();
        });
      }
    } catch {
      // Retain default Sign in with Google button
    }
  }

  function initPinGate({ scope, overlayId, inputsId, titleId, descId, feedbackId, onSuccess }) {
    const overlay = document.getElementById(overlayId);
    const wrap = document.getElementById(inputsId);
    const titleEl = document.getElementById(titleId);
    const descEl = document.getElementById(descId);
    const feedbackEl = document.getElementById(feedbackId);

    if (!overlay || !wrap || !titleEl || !descEl || !feedbackEl) {
      return { open: () => {} };
    }

    const boxes = Array.from(wrap.querySelectorAll('.pin-digit'));
    let mode = 'verify';
    let firstEntry = '';

    function resetInputs(focus = true) {
      boxes.forEach(b => { b.value = ''; });
      if (focus && boxes[0]) boxes[0].focus();
    }

    function triggerError(msg) {
      feedbackEl.classList.remove('verified');
      feedbackEl.textContent = msg;
      wrap.classList.remove('shake');
      void wrap.offsetWidth;
      wrap.classList.add('shake');
      resetInputs(true);
    }

    function open(isConfigured) {
      firstEntry = '';
      feedbackEl.textContent = '';
      if (isConfigured) {
        mode = 'verify';
        titleEl.textContent = scope === 'site' ? 'SITE SECURITY GATE' : 'BOUNTY VAULT GATE';
        descEl.textContent = 'Enter your permanently locked 5-digit PIN.';
      } else {
        mode = 'setup-1';
        titleEl.textContent = scope === 'site' ? 'SET PERMANENT SITE PIN' : 'SET PERMANENT BOUNTY PIN';
        descEl.textContent = 'Step 1 of 2: Enter a 5-digit PIN (unchangeable once verified twice).';
      }
      overlay.classList.add('active');
      overlay.setAttribute('aria-hidden', 'false');
      setTimeout(() => resetInputs(true), 90);
    }

    async function handleFiveDigits(pin) {
      if (mode === 'setup-1') {
        firstEntry = pin;
        mode = 'setup-2';
        descEl.textContent = 'Step 2 of 2: Re-enter the exact same 5-digit PIN to permanently lock.';
        feedbackEl.textContent = '';
        resetInputs(true);
        return;
      }

      if (mode === 'setup-2') {
        if (pin !== firstEntry) {
          firstEntry = '';
          mode = 'setup-1';
          descEl.textContent = 'Step 1 of 2: Enter a 5-digit PIN (unchangeable once verified twice).';
          triggerError('PIN mismatch. Restarting two-time verification.');
          return;
        }

        try {
          const res = await fetch('/api/pin/setup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ scope, pin: firstEntry, confirmPin: pin })
          });
          const data = await res.json();
          if (!res.ok) return triggerError(data.error || 'Failed to seal PIN.');

          feedbackEl.classList.add('verified');
          feedbackEl.textContent = 'PERMANENT PIN SEALED. ACCESS GRANTED.';
          setTimeout(() => {
            overlay.classList.remove('active');
            onSuccess();
          }, 260);
        } catch {
          triggerError('Server unreachable. Check Node.js backend.');
        }
        return;
      }

      try {
        const res = await fetch('/api/pin/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ scope, pin })
        });
        const data = await res.json();
        if (!res.ok) return triggerError(data.error || 'Access denied.');

        feedbackEl.classList.add('verified');
        feedbackEl.textContent = 'CLEARANCE VERIFIED.';
        setTimeout(() => {
          overlay.classList.remove('active');
          onSuccess();
        }, 220);
      } catch {
        triggerError('Server unreachable. Check Node.js backend.');
      }
    }

    boxes.forEach((box, i) => {
      box.addEventListener('input', e => {
        const clean = e.target.value.replace(/\D/g, '').slice(-1);
        e.target.value = clean;
        if (clean && i < boxes.length - 1) boxes[i + 1].focus();
        const combined = boxes.map(b => b.value).join('');
        if (combined.length === 5) handleFiveDigits(combined);
      });

      box.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !box.value && i > 0) {
          boxes[i - 1].value = '';
          boxes[i - 1].focus();
        }
      });

      box.addEventListener('paste', e => {
        e.preventDefault();
        const digits = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 5);
        if (!digits) return;
        digits.split('').forEach((d, idx) => {
          if (boxes[idx]) boxes[idx].value = d;
        });
        if (digits.length === 5) handleFiveDigits(digits);
        else boxes[Math.min(digits.length, 4)].focus();
      });
    });

    return { open };
  }

  window.BHCore = {
    injectGlobalAssassinLoop,
    mountEmblems,
    hydrateGoogleAuth,
    initPinGate
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectGlobalAssassinLoop();
    mountEmblems();
    hydrateGoogleAuth();
  });
})();