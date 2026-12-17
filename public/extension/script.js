/* ============================================================
   script.js - Interactive Engine for extension.frankbase.com
   Handles: Dark/Light Theme, Simulator Engine, Mobile Drawer,
            Autofill Simulation & Custom Domain Cryptography
   0 em-dash compliance (Rule 32)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ── 1. THEME TOGGLE ───────────────────────────────────── */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const html = document.documentElement;

  function initTheme() {
    const savedTheme = localStorage.getItem('fp_theme') || localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    themeToggleBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    themeToggleBtn.setAttribute('title', theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('fp_theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
    });
  }
  initTheme();

  /* ── 2. STICKY HEADER SCROLL ────────────────────────────── */
  const header = document.getElementById('site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 15);
    }, { passive: true });
  }

  /* ── 3. MOBILE HAMBURGER MENU ──────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* ── 4. LAUNCH BANNER DISMISSAL ────────────────────────── */
  const banner = document.getElementById('sale-banner');
  const dismissBtn = document.getElementById('dismiss-banner');
  if (banner && dismissBtn) {
    document.body.style.paddingTop = 'calc(var(--header-h) + 40px)';
    dismissBtn.addEventListener('click', () => {
      banner.style.display = 'none';
      document.body.style.paddingTop = 'var(--header-h)';
    });
  }

  /* ── 5. INTERACTIVE EXTENSION SIMULATOR ENGINE ──────────── */
  const tabBtns = document.querySelectorAll('.sim-tab-btn');
  const activeUrlDisplay = document.getElementById('sim-active-url-display');
  const domainInput = document.getElementById('sim-domain-input');
  const passOutput = document.getElementById('sim-pass-output');
  const profileSelect = document.getElementById('sim-profile-select');
  const autofillBtn = document.getElementById('sim-autofill-btn');
  const fillStatus = document.getElementById('sim-fill-status');
  const eyeBtn = document.getElementById('sim-eye-btn');
  const customDomainInput = document.getElementById('sim-custom-domain');

  // Pre-calculated deterministic sample mapping for instant simulation
  const sampleMap = {
    "Personal": {
      "github.com": "kX9$mP2#vL8@qW4!",
      "amazon.in": "zR4!bT7#nQ1$mK9@",
      "google.com": "jL5@xM8$wP2!vN6#",
      "g00gle.com": "fQ8#tY2!rV9$wZ3@"
    },
    "Office": {
      "github.com": "wC7#rP9$kL2@vM8!",
      "amazon.in": "hN2!qW5#zX8$mL4@",
      "google.com": "tK9$bV3!nP6#rQ2@",
      "g00gle.com": "mY4!wL8#tP1$kZ6@"
    },
    "Freelance": {
      "github.com": "vL8@qW4!kX9$mP2#",
      "amazon.in": "mL4@hN2!qW5#zX8$",
      "google.com": "rQ2@tK9$bV3!nP6#",
      "g00gle.com": "kZ6@mY4!wL8#tP1$"
    }
  };

  let currentDomain = "github.com";
  let currentProfile = "Personal";
  let isPasswordMasked = false;

  // Simple deterministic client hash generator for custom user inputs
  function derivePseudoPass(profile, domain) {
    if (sampleMap[profile] && sampleMap[profile][domain]) {
      return sampleMap[profile][domain];
    }
    let hash = 0;
    const combined = profile + ":" + domain + ":PBKDF2_SIM";
    for (let i = 0; i < combined.length; i++) {
      hash = ((hash << 5) - hash) + combined.charCodeAt(i);
      hash |= 0;
    }
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
    let res = "";
    let absHash = Math.abs(hash);
    for (let i = 0; i < 16; i++) {
      const idx = (absHash + i * 17) % chars.length;
      res += chars[idx];
    }
    return res;
  }

  function updateSimulation() {
    if (domainInput) domainInput.value = currentDomain;
    if (activeUrlDisplay) activeUrlDisplay.textContent = 'https://' + currentDomain + '/login';
    
    const pwd = derivePseudoPass(currentProfile, currentDomain);
    if (passOutput) {
      passOutput.value = isPasswordMasked ? "••••••••••••••••" : pwd;
    }
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDomain = btn.getAttribute('data-url');
      if (customDomainInput) customDomainInput.value = '';
      updateSimulation();
    });
  });

  if (customDomainInput) {
    customDomainInput.addEventListener('input', (e) => {
      const val = e.target.value.trim().toLowerCase();
      if (val) {
        tabBtns.forEach(b => b.classList.remove('active'));
        currentDomain = val.replace(/^https?:\/\//, '').split('/')[0];
        updateSimulation();
      }
    });
  }

  if (profileSelect) {
    profileSelect.addEventListener('change', (e) => {
      currentProfile = e.target.value;
      updateSimulation();
    });
  }

  if (eyeBtn) {
    eyeBtn.addEventListener('mouseenter', () => {
      if (passOutput) passOutput.value = derivePseudoPass(currentProfile, currentDomain);
    });
    eyeBtn.addEventListener('mouseleave', () => {
      if (isPasswordMasked && passOutput) passOutput.value = "••••••••••••••••";
    });
    eyeBtn.addEventListener('click', () => {
      isPasswordMasked = !isPasswordMasked;
      updateSimulation();
    });
  }

  if (autofillBtn) {
    autofillBtn.addEventListener('click', () => {
      if (fillStatus) {
        fillStatus.textContent = "⚡ Injected into active tab DOM in 0.05s! (Zero Clipboard Leak)";
      }
      autofillBtn.textContent = "✓ Injected Successfully!";
      autofillBtn.style.background = "#10b981";
      setTimeout(() => {
        if (fillStatus) fillStatus.textContent = "";
        autofillBtn.textContent = "⚡ Auto-Fill Active Tab (0.1s)";
        autofillBtn.style.background = "var(--accent)";
      }, 2500);
    });
  }

  updateSimulation();
});
