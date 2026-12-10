/* ── FrankPass PWA Install / Open-in-App / Open-in-Browser controller ──
   सभी पेजों पर एकसमान व्यवहार:
   - ऐप इंस्टॉल नहीं है → "Install" (1-क्लिक beforeInstallPrompt)
   - ऐप इंस्टॉल है पर ब्राउज़र टैब में हैं → "Open in App" (स्टैंडअलोन ऐप खोलने का बेस्ट-एफर्ट प्रयास)
   - ऐप पहले से स्टैंडअलोन चल रहा है → "Open in Browser"
   - iOS → Add to Home Screen गाइड
*/
(function() {
  'use strict';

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

  /* ── App लॉन्च करने का बेस्ट-एफर्ट प्रयास ── */
  function openInstalledApp() {
    showToast('🚀 ऐप खोलने का प्रयास किया जा रहा है...');
    // क्रोम/एज में इंस्टॉल्ड PWA को कस्टम प्रोटोकॉल हैंडलर से खोलें
    try {
      window.location.href = 'web+frankpass://open';
      return;
    } catch (e) {}
    // फॉलबैक: होम पर नेविगेट करें; यूजर होम स्क्रीन से ऐप खोलें
    window.location.href = '/';
  }

  /* ── ब्राउज़र में खोलें (स्टैंडअलोन ऐप से) ── */
  function openInBrowser() {
    // PWA विंडो से सिस्टम ब्राउज़र में खोलने का बेस्ट-एफर्ट प्रयास
    try {
      window.open(window.location.origin + '/', '_blank');
    } catch (e) {
      window.location.href = window.location.origin + '/';
    }
    showToast('🌐 ब्राउज़र में खोलने का प्रयास किया जा रहा है...');
  }

  /* ── इंस्टॉल करें ── */
  function installApp() {
    if (!deferredPrompt) {
      scrollToPlatformGuide();
      return;
    }
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(function(choiceResult) {
      deferredPrompt = null;
      try { localStorage.setItem(INSTALLED_KEY, 'true'); } catch (e) {}
      if (choiceResult.outcome === 'accepted') {
        renderOpenInAppMode();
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
    setHeading('App Already Running Standalone');
    setSub('आप पहले से स्टैंडअलोन ऑफलाइन ऐप का उपयोग कर रहे हैं।');
    getButtons().forEach(function(btn) {
      setButtonLabel(btn, '🌐 Open in Browser');
      btn.onclick = openInBrowser;
    });
  }

  function renderOpenInAppMode() {
    setBadge('&#10003; FrankPass App Installed on this Device', 'accent');
    setHeading('FrankPass App is Installed');
    setSub('अपने होम स्क्रीन ऐप आइकन से खोलें या नीचे दिए गए बटन से लॉन्च करें।');
    getButtons().forEach(function(btn) {
      setButtonLabel(btn, '🚀 Open in App');
      btn.onclick = openInstalledApp;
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
    renderInstallableMode();
  });

  window.addEventListener('appinstalled', function() {
    deferredPrompt = null;
    try { localStorage.setItem(INSTALLED_KEY, 'true'); } catch (e) {}
    renderOpenInAppMode();
    showToast('&#10003; ऐप सफलतापूर्वक इंस्टॉल हुआ!');
  });

  /* ── निष्पादन ── */
  function init() {
    var isAlreadyInstalled = false;
    try {
      if (localStorage.getItem(INSTALLED_KEY) === 'true') isAlreadyInstalled = true;
    } catch (e) {}

    if (isStandalone) {
      renderStandaloneMode();
      return;
    }

    if (navigator.getInstalledRelatedApps) {
      navigator.getInstalledRelatedApps().then(function(apps) {
        if (apps && apps.length > 0) {
          try { localStorage.setItem(INSTALLED_KEY, 'true'); } catch (e) {}
          renderOpenInAppMode();
        } else if (isAlreadyInstalled) {
          renderOpenInAppMode();
        } else if (isIOS) {
          renderIOSMode();
        } else {
          renderInstallableMode();
        }
      }).catch(function() {
        if (isAlreadyInstalled) renderOpenInAppMode();
        else if (isIOS) renderIOSMode();
        else renderInstallableMode();
      });
    } else if (isAlreadyInstalled) {
      renderOpenInAppMode();
    } else if (isIOS) {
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
