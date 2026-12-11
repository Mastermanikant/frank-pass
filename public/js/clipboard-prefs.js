(function initClipboardPrefs() {
  const isHi = document.documentElement.lang === 'hi';
  const autoCopy = (localStorage.getItem('fp_auto_copy') ?? 'true') === 'true';
  const showGenCopy = (localStorage.getItem('fp_btn_gen_copy') ?? 'true') === 'true';
  const showGenOnly = (localStorage.getItem('fp_btn_gen_only') ?? 'false') === 'true';
  const outputEditable = (localStorage.getItem('fp_output_editable') ?? 'false') === 'true';

  const genBtn = document.getElementById('generate-btn');
  const genOnlyBtn = document.getElementById('generate-only-btn');
  const outputEl = document.getElementById('output-password');
  const copyBtn = document.getElementById('copy-btn');

  if (genBtn && !showGenCopy && showGenOnly) {
    genBtn.style.display = 'none';
  }
  if (genOnlyBtn) {
    genOnlyBtn.style.display = showGenOnly ? 'flex' : 'none';
    genOnlyBtn.addEventListener('click', function () {
      window.__fpSkipAutoCopy = true;
      if (genBtn) genBtn.click();
    });
  }

  // Intercept clipboard.writeText only when auto-copy is disabled or Generate Only was clicked
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    const origWriteText = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = function (text) {
      if (window.__fpSkipAutoCopy || (!autoCopy && !window.__fpManualCopy)) {
        window.__fpSkipAutoCopy = false;
        return Promise.resolve();
      }
      return origWriteText(text);
    };
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      window.__fpManualCopy = true;
      if (outputEditable && outputEl && !outputEl.classList.contains('placeholder')) {
        const edited = (outputEl.innerText || outputEl.textContent || '').trim();
        if (edited && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(edited).catch(function () {});
        }
      }
      setTimeout(function () { window.__fpManualCopy = false; }, 100);
    }, true);
  }

  if (outputEditable && outputEl) {
    outputEl.setAttribute('contenteditable', 'true');
    outputEl.setAttribute('spellcheck', 'false');
    outputEl.title = isHi
      ? 'कॉपी से पहले अतिरिक्त अंक जोड़ने के लिए क्लिक करें'
      : 'Click to add extra characters before copying';
  }

  function showAutoCopyHint() {
    if (!autoCopy || localStorage.getItem('fp_autocopy_hint_seen') === '1') return;
    localStorage.setItem('fp_autocopy_hint_seen', '1');
    if (document.getElementById('fp-autocopy-hint')) return;

    const bar = document.createElement('div');
    bar.id = 'fp-autocopy-hint';
    bar.style.cssText = 'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:9998;background:var(--bg-secondary,#1e293b);color:var(--text-primary,#f8fafc);border:1px solid var(--border,#334155);border-radius:12px;padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;box-shadow:0 10px 30px rgba(0,0,0,0.35);max-width:92vw;font-size:0.82rem;';

    const msg = document.createElement('span');
    msg.textContent = isHi
      ? 'ऑटो-कॉपी चालू है। अतिरिक्त क्लिपबोर्ड सुरक्षा चाहिए?'
      : 'Auto-copy is ON. Want advanced clipboard security?';
    bar.appendChild(msg);

    const offBtn = document.createElement('button');
    offBtn.type = 'button';
    offBtn.textContent = isHi ? 'ऑटो-कॉपी बंद करें' : 'Turn Off Auto-Copy';
    offBtn.style.cssText = 'background:var(--accent,#6366f1);color:#fff;border:none;border-radius:8px;padding:6px 10px;font-size:0.78rem;font-weight:700;cursor:pointer;';
    offBtn.addEventListener('click', function () {
      localStorage.setItem('fp_auto_copy', 'false');
      bar.remove();
      location.reload();
    });
    bar.appendChild(offBtn);

    const profLink = document.createElement('a');
    profLink.href = isHi ? '/hi/profile' : '/en/profile';
    profLink.textContent = isHi ? 'Profile Settings' : 'Profile Settings';
    profLink.style.cssText = 'color:var(--accent-light,#818cf8);font-weight:600;text-decoration:underline;font-size:0.78rem;';
    bar.appendChild(profLink);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Dismiss');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = 'background:transparent;color:var(--text-muted,#94a3b8);border:none;font-size:0.9rem;cursor:pointer;padding:2px 6px;';
    closeBtn.addEventListener('click', function () { bar.remove(); });
    bar.appendChild(closeBtn);

    document.body.appendChild(bar);
  }

  if (genBtn) {
    genBtn.addEventListener('click', function () {
      setTimeout(showAutoCopyHint, 450);
    });
  }
})();
