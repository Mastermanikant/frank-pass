/* ── FrankPass PWA Install / Open-in-App / Open-in-Browser controller ──
   सभी पेजों पर एकसमान व्यवहार:
   - ऐप इंस्टॉल नहीं है → "Install" (1-क्लिक beforeInstallPrompt)
   - ऐप इंस्टॉल है पर ब्राउज़र टैब में हैं → "Open in App" (स्टैंडअलोन ऐप खोलने का बेस्ट-एफर्ट प्रयास)
   - ऐप पहले से स्टैंडअलोन चल रहा है → "Open in Browser"
   - iOS → Add to Home Screen गाइड
*/
(function() {
  'use strict';
  window.__FP_PWA_CONTROLLER__ = true;

  var BTN_SEL = 'button.pwa-install-btn';
  var STATUS_ID = 'pwa-status-badge';
  var HEADING_ID = 'pwa-card-heading';
  var SUB_ID = 'pwa-card-sub';
  var INSTALLED_KEY = 'fp_pwa_installed';

  var deferredPrompt = null;
  var isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

  function getButtons() {
    try {
      return Array.prototype.slice.call(document.querySelectorAll(BTN_SEL));
    } catch (e) {
      return [];
    }
  }

  function escapeHtml(text) {
    var map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return String(text).replace(/[&<>"']/g, function(m) { return map[m]; });
  }

  function setButtonLabel(btn, label) {
    var iconHtml = '';
    var first = btn.firstElementChild;
    if (first) {
      var tag = first.tagName;
      var txt = (first.textContent || '').trim();
      if (tag === 'SPAN' && txt.length <= 3) {
        iconHtml = first.outerHTML + ' ';
      } else if (tag === 'SVG' || tag === 'IMG') {
        iconHtml = first.outerHTML + ' ';
      }
    }
    btn.innerHTML = iconHtml + '<span class="pwa-install-label" style="display:inline-block">' + escapeHtml(label) + '</span>';
  }

  function setBadge(html, kind) {
    var el = document.getElementById(STATUS_ID);
    if (!el) return;
    if (kind === 'success') {
      el.style.background = 'rgba(16,185,129,0.15)';
      el.style.borderColor = 'rgba(16,185,129,0.35)';
      el.style.color = 'var(--success, #10b981)';
    } else if (kind === 'accent') {
      el.style.background = 'rgba(139,92,246,0.15)';
      el.style.borderColor = 'rgba(139,92,246,0.35)';
      el.style.color = 'var(--accent-light, #8b5cf6)';
    }
    el.innerHTML = html;
  }

  function setHeading(text) {
    var el = document.getElementById(HEADING_ID);
    if (el) el.textContent = text;
  }

  function setSub(text) {
    var el = document.getElementById(SUB_ID);
    if (el) el.textContent = text;
  }

  function showToast(msg) {
    var toast = document.getElementById('toast-msg');
    if (!toast) return;
    toast.innerHTML = msg;
    toast.classList.add('show');
    setTimeout(function() { toast.classList.remove('show'); }, 2500);
  }

  function scrollToPlatformGuide() {
    var active = document.querySelector('.platform-tab-btn.active') || document.querySelector('.platform-tab-btn');
    if (active) active.scrollIntoView({ behavior: 'smooth' });
    showToast('नीचे दिए गए डिवाइस निर्देशों का पालन करें &#128071;');
  }

  /* ── इंस्टॉल करें (1-Click) ── */
  function installApp() {
    var promptEvent = deferredPrompt || window.__fpDeferredPrompt;
    if (!promptEvent) {
      scrollToPlatformGuide();
      return;
    }
    promptEvent.prompt();
    promptEvent.userChoice.then(function(choiceResult) {
      deferredPrompt = null;
      window.__fpDeferredPrompt = null;
      if (choiceResult && choiceResult.outcome === 'accepted') {
        try { localStorage.setItem(INSTALLED_KEY, 'true'); } catch (e) {}
        renderStandaloneMode();
        showToast('&#10003; ऐप सफलतापूर्वक इंस्टॉल हुआ!');
      } else {
        showToast('इंस्टॉलेशन रद्द कर दिया गया।');
      }
    }).catch(function(err) {
      console.warn('Install prompt error:', err);
      scrollToPlatformGuide();
    });
  }

  /* ── अवस्था रेंडरर ── */
  function renderStandaloneMode() {
    setBadge('&#10003; FrankPass App Active (Standalone Offline Mode)', 'success');
    setHeading('App Already Installed & Active');
    setSub('आपका FrankPass ऐप सफलतापूर्वक इंस्टॉल है।');
    getButtons().forEach(function(btn) {
      btn.style.display = 'none';
    });
  }

  function renderIOSMode() {
    setBadge('🍏 Apple iOS Web App Ready', 'accent');
    setHeading('Add to Home Screen (iOS)');
    setSub('सफारी में शेयर बटन दबाएं फिर "Add to Home Screen" चुनें।');
    getButtons().forEach(function(btn) {
      setButtonLabel(btn, '🍏 Add to Home Screen (iOS)');
      btn.onclick = function() {
        var tab = document.querySelector('[data-tab="tab-ios"]');
        if (tab) tab.click();
        var pane = document.getElementById('tab-ios');
        if (pane) pane.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('Share दबाएं &rarr; "Add to Home Screen" चुनें');
      };
    });
  }

  function renderInstallableMode() {
    setBadge('&#10003; 1-Click Install Ready', 'accent');
    setHeading('Get the Standalone App');
    setSub('इंस्टॉल बटन दबाएं, फिर ब्राउज़र पॉपअप में "Install" दबाएं।');
    getButtons().forEach(function(btn) {
      setButtonLabel(btn, '⚡ Install FrankPass App (1-Click)');
      btn.onclick = installApp;
    });
  }

  /* ── इवेंट लिसनर्स ── */
  window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    deferredPrompt = e;
    window.__fpDeferredPrompt = e;
    try { localStorage.removeItem(INSTALLED_KEY); } catch (err) {}
    renderInstallableMode();
  });

  window.addEventListener('appinstalled', function() {
    deferredPrompt = null;
    window.__fpDeferredPrompt = null;
    try { localStorage.setItem(INSTALLED_KEY, 'true'); } catch (e) {}
    renderStandaloneMode();
    showToast('&#10003; ऐप सफलतापूर्वक इंस्टॉल हुआ!');
  });

  /* ── निष्पादन ── */
  function init() {
    if (isStandalone) {
      renderStandaloneMode();
      return;
    }

    if (deferredPrompt || window.__fpDeferredPrompt) {
      renderInstallableMode();
      return;
    }

    if (isIOS) {
      renderIOSMode();
    } else {
      renderInstallableMode();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
