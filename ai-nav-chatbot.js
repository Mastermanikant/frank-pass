(function () {
  'use strict';

  if (document.getElementById('fp-ai-chatbot-root')) return;

  var DATA = {
    en: {
      title: 'FrankPass AI Help',
      subtitle: '100% Offline & Deterministic Guide',
      summary: 'FrankPass is a 100% offline, deterministic, zero-knowledge password toolkit. Expand a category below to jump straight to any page:',
      readMoreBtn: 'Read more',
      readLessBtn: 'Show less',
      readMoreText: 'Unlike traditional password managers that store your passwords in a cloud or local vault, FrankPass never saves anything. It uses deterministic cryptography in your browser to mathematically recreate the exact same strong password, PIN, or passphrase every time from your secret key and platform name. It works 100% offline as a PWA, requires zero accounts, and keeps your data strictly on your device.',
      changeLang: 'Change Language',
      openLink: 'Go to this page ->',
      currentTag: 'Current',
      categories: [
        {
          id: 'tools',
          label: 'Password Tools',
          hint: 'Deterministic generator, PINs & passphrase guide',
          items: [
            { label: 'Deterministic Generator', desc: 'Recreate the exact same strong password anytime from your secret key and platform name without storing anything.', url: '/' },
            { label: 'Random Password', desc: 'Create one-time, high-entropy random passwords locally in your browser when you do not need deterministic recovery.', url: '/random-password-generator.html' },
            { label: 'Deterministic PIN', desc: 'Generate repeatable 4 to 8 digit numeric PINs for banking, cards, and devices using your secret key.', url: '/pin.html' },
            { label: 'Passphrase Guide', desc: 'Learn how to build memorable yet uncrackable multi-word passphrases.', url: '/what-makes-a-password-strong-and-passphrase-guide.html' }
          ]
        },
        {
          id: 'privacy',
          label: 'Privacy & Offline',
          hint: 'Zero-knowledge architecture & offline PWA',
          items: [
            { label: 'Invisible Vault', desc: 'See why stored password vaults get breached and how FrankPass eliminates storage risk.', url: '/where-password-managers-fail-and-invisible-vault.html' },
            { label: 'Technical Whitepaper', desc: 'Read the cryptographic and deterministic math behind FrankPass.', url: '/whitepaper.html' },
            { label: 'Install Offline (PWA)', desc: 'Install FrankPass on your device to use it completely without internet.', url: '/install.html' },
            { label: 'Secret Key Guide', desc: 'Learn how to choose and protect a strong master secret key you will never forget.', url: '/secret-key-guide.html' }
          ]
        },
        {
          id: 'learn',
          label: 'Learn & AI Guides',
          hint: 'AI verification, docs, FAQ & free model',
          items: [
            { label: 'Understand with AI', desc: 'Verify FrankPass security claims using ready-made prompts in any AI assistant.', url: '/understand-with-ai.html' },
            { label: 'Documentation', desc: 'Step-by-step guides for using FrankPass on web and browser extensions.', url: '/docs.html' },
            { label: 'FAQ', desc: 'Quick answers about security, password recovery, and daily usage.', url: '/faq.html' },
            { label: 'Pricing & Free Model', desc: 'See how FrankPass stays free without tracking or selling user data.', url: '/pricing.html' }
          ]
        }
      ]
    },
    hi: {
      title: 'FrankPass AI हेल्प',
      subtitle: '100% ऑफलाइन और डिटरमिनिस्टिक गाइड',
      summary: 'FrankPass एक 100% ऑफलाइन, डिटरमिनिस्टिक और जीरो-नॉलेज पासवर्ड टूलकिट है। नीचे किसी कैटेगरी को खोलें और सीधे संबंधित पेज पर जाएं:',
      readMoreBtn: 'और पढ़ें',
      readLessBtn: 'कम दिखाएं',
      readMoreText: 'पारंपरिक पासवर्ड मैनेजर आपके पासवर्ड को क्लाउड या लोकल वॉल्ट में सेव करते हैं, लेकिन FrankPass कुछ भी सेव नहीं करता। यह आपके ब्राउज़र में डिटरमिनिस्टिक क्रिप्टोग्राफी का उपयोग करके आपकी सीक्रेट की और प्लेटफॉर्म के नाम से हर बार गणितीय रूप से वही मजबूत पासवर्ड, पिन या पासफ्रेज दोबारा तैयार करता है। यह PWA के रूप में 100% ऑफलाइन काम करता है, इसके लिए किसी अकाउंट की जरूरत नहीं है और आपका डेटा पूरी तरह आपके डिवाइस पर ही रहता है।',
      changeLang: 'भाषा बदलें',
      openLink: 'इस पेज पर जाएं ->',
      currentTag: 'मौजूदा पेज',
      categories: [
        {
          id: 'tools',
          label: 'पासवर्ड टूल्स',
          hint: 'डिटरमिनिस्टिक जनरेटर, पिन और पासफ्रेज गाइड',
          items: [
            { label: 'डिटरमिनिस्टिक जनरेटर', desc: 'बिना कुछ सेव किए अपनी सीक्रेट की और प्लेटफॉर्म से हर बार वही मजबूत पासवर्ड पाएं।', url: '/' },
            { label: 'रैंडम पासवर्ड', desc: 'जब आपको दोबारा रिकवरी की जरूरत न हो, तो ब्राउज़र में लोकल रूप से वन-टाइम रैंडम पासवर्ड बनाएं।', url: '/random-password-generator.html' },
            { label: 'डिटरमिनिस्टिक पिन (PIN)', desc: 'अपनी सीक्रेट की से बैंकिंग, कार्ड और डिवाइस के लिए हर बार वही 4 से 8 अंकों का सुरक्षित पिन पाएं।', url: '/pin.html' },
            { label: 'पासफ्रेज गाइड', desc: 'जानें कि याद रखने में आसान लेकिन बेहद मजबूत पासफ्रेज कैसे बनाएं।', url: '/hi/what-makes-a-password-strong-and-passphrase-guide.html' }
          ]
        },
        {
          id: 'privacy',
          label: 'प्राइवेसी और ऑफलाइन',
          hint: 'जीरो-नॉलेज सुरक्षा और ऑफलाइन PWA',
          items: [
            { label: 'इनविजिबल वॉल्ट', desc: 'जानें कि सेव किए गए पासवर्ड वॉल्ट क्यों हैक होते हैं और FrankPass स्टोरेज का जोखिम कैसे खत्म करता है।', url: '/hi/where-password-managers-fail-and-invisible-vault.html' },
            { label: 'टेक्निकल व्हाइटपेपर', desc: 'FrankPass के क्रिप्टोग्राफिक और डिटरमिनिस्टिक गणित को विस्तार से पढ़ें।', url: '/hi/whitepaper.html' },
            { label: 'ऑफलाइन इंस्टॉल (PWA)', desc: 'बिना इंटरनेट के उपयोग करने के लिए अपने डिवाइस पर FrankPass इंस्टॉल करें।', url: '/hi/install.html' },
            { label: 'सीक्रेट की गाइड', desc: 'एक मजबूत मास्टर सीक्रेट की चुनने और सुरक्षित रखने के सबसे अच्छे तरीके।', url: '/hi/secret-key-guide.html' }
          ]
        },
        {
          id: 'learn',
          label: 'सीखें और AI गाइड',
          hint: 'AI जांच, लाइब्रेरी, मूल्य और प्रोफाइल',
          items: [
            { label: 'AI के साथ समझें', desc: 'किसी भी AI असिस्टेंट में तैयार प्रॉम्प्ट्स से FrankPass की सुरक्षा की जांच करें।', url: '/hi/understand-with-ai.html' },
            { label: 'रिसोर्स लाइब्रेरी', desc: 'सभी सुरक्षा गाइड और डॉक्यूमेंटेशन एक ही जगह देखें।', url: '/hi/library.html' },
            { label: 'मूल्य निर्धारण (Pricing)', desc: 'जानें कि डेटा बेचे या ट्रैक किए बिना FrankPass फ्री कैसे रहता है।', url: '/hi/pricing.html' },
            { label: 'प्रोफाइल और टूल्स', desc: 'अपनी प्रोफाइल और अन्य उपयोगी सेटिंग्स देखें।', url: '/hi/profile.html' }
          ]
        }
      ]
    }
  };

  var style = document.createElement('style');
  style.textContent = [
    '#fp-ai-chatbot-root{font-family:inherit;position:fixed;bottom:18px;right:18px;z-index:9999}',
    '#fp-ai-fab-wrap{display:inline-flex;align-items:center;gap:4px}',
    '#fp-ai-fab{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;border:1px solid var(--border,rgba(148,163,184,.35));background:var(--accent,#2563eb);color:#fff;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.22);transition:transform .15s ease}',
    '#fp-ai-fab:hover{transform:translateY(-2px)}',
    '#fp-ai-fab-min{width:22px;height:22px;border-radius:999px;border:1px solid var(--border,rgba(148,163,184,.35));background:var(--card-glass-bg,var(--bg-primary,#0f172a));color:var(--text-primary,#f8fafc);font-size:13px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2)}',
    '#fp-ai-fab-wrap.minimized #fp-ai-fab{width:22px;height:22px;padding:0;justify-content:center;border-radius:999px;opacity:.85}',
    '#fp-ai-fab-wrap.minimized #fp-ai-fab svg,#fp-ai-fab-wrap.minimized #fp-ai-fab span,#fp-ai-fab-wrap.minimized #fp-ai-fab-min{display:none}',
    '#fp-ai-fab-wrap.minimized #fp-ai-fab::after{content:"";width:8px;height:8px;border-radius:999px;background:#fff}',
    '@media (max-width:768px){#fp-ai-chatbot-root{bottom:78px;right:14px}#fp-ai-drawer{bottom:128px;right:14px;left:14px;width:auto;max-width:380px;margin-left:auto}}',
    '#fp-ai-drawer{position:fixed;bottom:72px;right:18px;width:min(380px,calc(100vw - 32px));height:min(540px,calc(100vh - 100px));display:none;flex-direction:column;border-radius:18px;border:1px solid var(--border,rgba(148,163,184,.3));background:var(--card-glass-bg,var(--bg-primary,#0f172a));color:var(--text-primary,#f8fafc);box-shadow:0 18px 48px rgba(0,0,0,.35);backdrop-filter:blur(16px);overflow:hidden;overscroll-behavior:contain}',
    '#fp-ai-drawer.open{display:flex}',
    '.fp-ai-head{flex-shrink:0;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--border,rgba(148,163,184,.2))}',
    '.fp-ai-title{font-weight:800;font-size:15px;margin:0}',
    '.fp-ai-sub{font-size:11px;opacity:.75;margin:2px 0 0}',
    '.fp-ai-close{background:transparent;border:none;color:inherit;font-size:20px;line-height:1;cursor:pointer;padding:4px 8px;border-radius:8px}',
    '.fp-ai-body{flex:1;min-height:0;padding:14px 16px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:10px;font-size:13.5px;line-height:1.45}',
    '.fp-ai-msg{padding:10px 12px;border-radius:12px;background:var(--bg-secondary,rgba(148,163,184,.12));border:1px solid var(--border,rgba(148,163,184,.18))}',
    '.fp-ai-readmore-btn{margin-top:6px;padding:0;background:none;border:none;color:var(--accent,#38bdf8);font-size:12px;font-weight:700;cursor:pointer;text-decoration:underline}',
    '.fp-ai-readmore-text{margin-top:8px;font-size:12.5px;opacity:.9;line-height:1.5;border-top:1px solid var(--border,rgba(148,163,184,.2));padding-top:8px}',
    '.fp-ai-btns{display:flex;flex-wrap:wrap;gap:8px}',
    '.fp-ai-btn{padding:8px 12px;border-radius:10px;border:1px solid var(--border,rgba(148,163,184,.3));background:transparent;color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;text-align:left;transition:background .15s}',
    '.fp-ai-btn:hover{background:var(--bg-secondary,rgba(148,163,184,.18))}',
    '.fp-ai-btn.primary{background:var(--accent,#2563eb);color:#fff;border-color:transparent;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}',
    '.fp-ai-acc{border:1px solid var(--border,rgba(148,163,184,.25));border-radius:12px;overflow:hidden;flex-shrink:0}',
    '.fp-ai-acc-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:var(--bg-secondary,rgba(148,163,184,.08));border:none;color:inherit;cursor:pointer;text-align:left}',
    '.fp-ai-acc-btn:hover{background:var(--bg-secondary,rgba(148,163,184,.18))}',
    '.fp-ai-acc-title{font-weight:700;font-size:13.5px}',
    '.fp-ai-acc-hint{font-size:11.5px;opacity:.75;margin-top:2px}',
    '.fp-ai-acc-panel{display:none;flex-direction:column;gap:8px;padding:10px 12px;border-top:1px solid var(--border,rgba(148,163,184,.2))}',
    '.fp-ai-acc.expanded .fp-ai-acc-panel{display:flex}',
    '.fp-ai-item{padding:8px 10px;border-radius:10px;background:var(--bg-secondary,rgba(148,163,184,.08));border:1px solid var(--border,rgba(148,163,184,.16))}',
    '.fp-ai-item-title{font-weight:700;font-size:13px;display:flex;align-items:center;gap:6px}',
    '.fp-ai-badge{font-size:10px;padding:2px 6px;border-radius:999px;background:var(--accent,#2563eb);color:#fff;font-weight:700}',
    '.fp-ai-item-desc{font-size:11.5px;opacity:.82;margin:3px 0 6px}',
    '.fp-ai-item-link{display:inline-block;font-size:12px;font-weight:700;color:var(--accent,#38bdf8);text-decoration:none}',
    '.fp-ai-item-link:hover{text-decoration:underline}',
    '.fp-ai-foot{display:flex;gap:8px;margin-top:4px;flex-shrink:0}'
  ].join('');
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.id = 'fp-ai-chatbot-root';
  root.innerHTML = [
    '<div id="fp-ai-drawer" role="dialog" aria-label="FrankPass Navigation Assistant">',
    '  <div class="fp-ai-head">',
    '    <div><div class="fp-ai-title" id="fp-ai-title">FrankPass AI Help</div><div class="fp-ai-sub" id="fp-ai-sub">Offline & Deterministic</div></div>',
    '    <div style="display:flex;align-items:center;gap:4px">',
    '      <button type="button" class="fp-ai-close" id="fp-ai-head-lang" aria-label="Change Language" title="Change Language" style="display:inline-flex;align-items:center;justify-content:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg></button>',
    '      <button type="button" class="fp-ai-close" id="fp-ai-close" aria-label="Close">&times;</button>',
    '    </div>',
    '  </div>',
    '  <div class="fp-ai-body" id="fp-ai-body"></div>',
    '</div>',
    '<div id="fp-ai-fab-wrap">',
    '  <button type="button" id="fp-ai-fab" aria-label="Open AI Navigation Assistant"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg><span>AI Help</span></button>',
    '  <button type="button" id="fp-ai-fab-min" aria-label="Minimize AI Help">&times;</button>',
    '</div>'
  ].join('');
  document.body.appendChild(root);

  var drawer = document.getElementById('fp-ai-drawer');
  var body = document.getElementById('fp-ai-body');
  var titleEl = document.getElementById('fp-ai-title');
  var subEl = document.getElementById('fp-ai-sub');
  var fab = document.getElementById('fp-ai-fab');
  var closeBtn = document.getElementById('fp-ai-close');
  var headLangBtn = document.getElementById('fp-ai-head-lang');
  headLangBtn.onclick = function () {
    state.lang = state.lang === 'en' ? 'hi' : (state.lang === 'hi' ? 'en' : null);
    state.openCat = null;
    state.readMore = false;
    render();
  };

  var state = { lang: null, openCat: null, readMore: false };
  var currentPath = window.location.pathname || '/';

  function render() {
    body.innerHTML = '';
    if (!state.lang) {
      titleEl.textContent = 'FrankPass AI Help';
      subEl.textContent = '100% Offline & Deterministic';
      body.innerHTML = '<div class="fp-ai-msg">Choose your language / अपनी भाषा चुनें</div>';
      var wrap = document.createElement('div');
      wrap.className = 'fp-ai-btns';
      [['en', 'English'], ['hi', 'हिन्दी']].forEach(function (pair) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'fp-ai-btn primary';
        b.textContent = pair[1];
        b.onclick = function () { state.lang = pair[0]; state.openCat = null; state.readMore = false; render(); };
        wrap.appendChild(b);
      });
      body.appendChild(wrap);
      return;
    }

    var t = DATA[state.lang];
    titleEl.textContent = t.title;
    subEl.textContent = t.subtitle;

    var sum = document.createElement('div');
    sum.className = 'fp-ai-msg';
    var sumText = document.createElement('div');
    sumText.textContent = t.summary;
    sum.appendChild(sumText);

    if (state.readMore) {
      var moreDiv = document.createElement('div');
      moreDiv.className = 'fp-ai-readmore-text';
      moreDiv.textContent = t.readMoreText;
      sum.appendChild(moreDiv);
    }

    var rmBtn = document.createElement('button');
    rmBtn.type = 'button';
    rmBtn.className = 'fp-ai-readmore-btn';
    rmBtn.textContent = state.readMore ? t.readLessBtn : t.readMoreBtn;
    rmBtn.onclick = function () { state.readMore = !state.readMore; render(); };
    sum.appendChild(rmBtn);
    body.appendChild(sum);

    t.categories.forEach(function (c) {
      var isExp = state.openCat === c.id;
      var acc = document.createElement('div');
      acc.className = 'fp-ai-acc' + (isExp ? ' expanded' : '');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fp-ai-acc-btn';
      btn.setAttribute('aria-expanded', isExp ? 'true' : 'false');
      btn.innerHTML = '<div><div class="fp-ai-acc-title">' + c.label + '</div><div class="fp-ai-acc-hint">' + c.hint + '</div></div><span>' + (isExp ? '−' : '+') + '</span>';
      btn.onclick = function () {
        state.openCat = isExp ? null : c.id;
        render();
      };
      acc.appendChild(btn);

      var panel = document.createElement('div');
      panel.className = 'fp-ai-acc-panel';
      c.items.forEach(function (it) {
        var isCurrent = currentPath === it.url;
        var card = document.createElement('div');
        card.className = 'fp-ai-item';
        var badge = isCurrent ? '<span class="fp-ai-badge">' + t.currentTag + '</span>' : '';
        card.innerHTML = '<div class="fp-ai-item-title"><span>' + it.label + '</span>' + badge + '</div><div class="fp-ai-item-desc">' + it.desc + '</div><a class="fp-ai-item-link" href="' + it.url + '">' + t.openLink + '</a>';
        panel.appendChild(card);
      });
      acc.appendChild(panel);
      body.appendChild(acc);
    });

    var foot = document.createElement('div');
    foot.className = 'fp-ai-foot';
    var langBtn = document.createElement('button');
    langBtn.type = 'button';
    langBtn.className = 'fp-ai-btn';
    langBtn.style.display = 'inline-flex';
    langBtn.style.alignItems = 'center';
    langBtn.style.gap = '6px';
    langBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg><span>' + t.changeLang + '</span>';
    langBtn.onclick = function () { state.lang = null; state.openCat = null; state.readMore = false; render(); };
    foot.appendChild(langBtn);
    body.appendChild(foot);
  }

  body.addEventListener('wheel', function (e) {
    var atTop = body.scrollTop === 0 && e.deltaY < 0;
    var atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 1 && e.deltaY > 0;
    if (atTop || atBottom) e.preventDefault();
  }, { passive: false });

  var fabWrap = document.getElementById('fp-ai-fab-wrap');
  var fabMin = document.getElementById('fp-ai-fab-min');
  fabMin.onclick = function (e) {
    e.stopPropagation();
    drawer.classList.remove('open');
    fabWrap.classList.add('minimized');
  };
  fab.onclick = function () {
    if (fabWrap.classList.contains('minimized')) {
      fabWrap.classList.remove('minimized');
      return;
    }
    var isOpen = drawer.classList.toggle('open');
    if (isOpen) render();
  };
  closeBtn.onclick = function () { drawer.classList.remove('open'); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') drawer.classList.remove('open');
  });
  drawer.addEventListener('click', function (e) {
    e.stopPropagation();
  });
  document.addEventListener('click', function (e) {
    if (drawer.classList.contains('open') && !root.contains(e.target) && document.body.contains(e.target)) {
      drawer.classList.remove('open');
    }
  });
})();
