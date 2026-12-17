(function () {
  'use strict';

  if (document.getElementById('fp-ai-chatbot-root')) return;

  var QA_BANK = [
    {
      id: 'pricing',
      next: ['trial', 'coupon', 'extension', 'pin', 'contact'],
      keys: ['price', 'pricing', 'cost', 'rate', 'rs', 'rupee', 'inr', 'usd', 'dollar', 'ppp', 'multi', 'discount', 'कीमत', 'दाम', 'प्राइस', 'छूट'],
      en: {
        q: 'Pricing & Multi-PC',
        a: 'Core generator, PWA, and Guest Extension are 100% Free Forever. FrankPass Pro (1-PC) in India is ₹200 (1-Yr), ₹500 (5-Yr), or ₹1,600 (Lifetime), and Globally $3 (1-Yr), $6 (5-Yr), or $25 (Lifetime), with PPP across 230 countries. On 1 PC, get 50% OFF via social share (FP50). Multi-PC auto-discounts: 2 PCs 25% up to 10+ PCs 50%.',
        url: '/en/pricing'
      },
      hi: {
        q: 'कीमत और Multi-PC',
        a: 'कोर जनरेटर, PWA और Guest Extension हमेशा के लिए 100% मुफ्त हैं। FrankPass Pro (1-PC) भारत में ₹200 (1-वर्ष), ₹500 (5-वर्ष) और ₹1,600 (लाइफटाइम) है, व ग्लोबल बेस $3/$6/$25 USD है (230 देशों में PPP)। 1 PC पर सोशल शेयर से 50% छूट (FP50) मिलती है, और 2 PCs पर 25% से लेकर 10+ PCs पर 50% तक ऑटो-डिस्काउंट जुड़ता है।',
        url: '/hi/pricing'
      }
    },
    {
      id: 'coupon',
      next: ['trial', 'pricing', 'extension', 'creator', 'contact'],
      keys: ['coupon', 'promo', 'fp50', 'motherboard', 'hardware', 'hwid', 'reinstall', 'windows', 'ssd', 'transfer', 'कूपन', 'मदरबोर्ड', 'रिप्लेसमेंट'],
      en: {
        q: 'Coupon & HWID License',
        a: 'There are two ways to get 50% off (FP50): (1) Lifetime 1-PC replacement or 2nd PC purchase after buying 1 PC, or (2) Use the 30-day free trial without personal info for 10+ days and share an authentic review tagging @frankpasshq & @mastermanikant. Reinstalling Windows or formatting an SSD keeps your HWID intact.',
        url: '/en/faq#motherboard-and-os-reinstall'
      },
      hi: {
        q: 'कूपन और HWID लाइसेंस',
        a: '50% छूट (FP50) पाने के दो तरीके हैं: (1) 1 PC खरीदने के बाद जीवन में 1 बार PC रिप्लेसमेंट या दूसरा PC लेने पर, या (2) बिना कोई निजी जानकारी दिए 30-दिन के ट्रायल का कम से कम 10 दिन उपयोग कर सोशल मीडिया पर हमें टैग (@frankpasshq, @mastermanikant) करते हुए अपना सच्चा रिव्यू शेयर करने पर।',
        url: '/hi/faq#motherboard-and-os-reinstall'
      }
    },
    {
      id: 'trial',
      next: ['pricing', 'extension', 'coupon', 'offline', 'contact'],
      keys: ['trial', 'refund', 'money', 'cancel', 'test', 'ट्रायल', 'रिफंड', 'पैसे'],
      en: {
        q: 'Trial & Refund Policy',
        a: 'Every PC gets a 30-day 100% free offline trial (no email or card required). Because you can test everything first, a Strict No-Refund policy applies once payment is completed.',
        url: '/en/legal'
      },
      hi: {
        q: 'फ्री ट्रायल व रिफंड नीति',
        a: 'खरीदने से पहले हर PC पर 30-दिन का 100% फ्री ऑफलाइन ट्रायल (बिना ईमेल या कार्ड) मिलता है। पेमेंट पूरा होने के बाद Strict No-Refund नीति लागू होती है।',
        url: '/hi/legal'
      }
    },
    {
      id: 'extension',
      next: ['secret', 'pin', 'trial', 'pricing', 'contact'],
      keys: ['extension', 'chrome', 'edge', 'browser', 'guest', 'autofill', 'mac', 'linux', 'एक्सटेंशन', 'क्रोम', 'ब्राउज़र', 'ऑटोफिल'],
      en: {
        q: 'Browser Extension',
        a: 'Verified live on Windows (Chrome & Edge) with 100% Free Forever Instant Guest Mode (Ctrl+Shift+F, zero-clipboard DOM injection). Since it is built for Chrome, users on other OSes can also test it during the 30-day free trial.',
        url: '/en/extension'
      },
      hi: {
        q: 'ब्राउज़र एक्सटेंशन',
        a: 'Windows पर Chrome और Edge के लिए वेरिफाइड व लाइव है (Ctrl+Shift+F, Instant Guest Mode हमेशा मुफ्त)। चूंकि यह Chrome के लिए बना है, अन्य OS वाले यूजर भी 30-दिन के ट्रायल में इसे टेस्ट कर सकते हैं।',
        url: '/hi/extension'
      }
    },
    {
      id: 'pin',
      next: ['secret', 'extension', 'offline', 'pricing', 'contact'],
      keys: ['pin', 'atm', 'upi', 'mpin', 'bank', 'gpay', 'phonepe', 'पिन', 'एटीएम', 'यूपीआई', 'बैंक'],
      en: {
        q: 'ATM & UPI PINs',
        a: 'Use the Deterministic PIN Generator to calculate repeatable 4, 6, or 8-digit ATM, UPI, and banking mPINs offline from your Master Secret Key and Bank Name.',
        url: '/en/pin'
      },
      hi: {
        q: 'ATM और UPI PIN',
        a: 'Deterministic PIN Generator से अपनी Master Secret Key और बैंक नाम के जरिए 4, 6 या 8 अंकों का ATM, UPI और mPIN ऑफलाइन बनाएं।',
        url: '/hi/pin'
      }
    },
    {
      id: 'secret',
      next: ['pin', 'extension', 'totp', 'offline', 'contact'],
      keys: ['forgot', 'recover', 'reset', 'secret', 'master', 'key', 'भूल', 'रिकवर', 'मास्टर', 'सीक्रेट'],
      en: {
        q: 'Forgot Secret Key?',
        a: 'FrankPass stores 0 bytes on any server, so there is no Forgot Password button and support cannot reset your Master Secret Key. Always keep an offline paper backup in a safe place.',
        url: '/en/secret-key-guide'
      },
      hi: {
        q: 'सीक्रेट की भूल गए?',
        a: 'FrankPass सर्वर पर 0 Bytes डेटा रखता है, इसलिए कोई Forgot Password विकल्प नहीं है और सपोर्ट टीम भी आपकी की रीसेट नहीं कर सकती। हमेशा ऑफलाइन डायरी में बैकअप लिखकर रखें।',
        url: '/hi/secret-key-guide'
      }
    },
    {
      id: 'totp',
      next: ['secret', 'offline', 'pricing', 'extension', 'contact'],
      keys: ['totp', '2fa', 'passkey', 'authenticator', 'टूएफए', 'पासकी'],
      en: {
        q: 'TOTP 2FA & Passkeys',
        a: 'By design, FrankPass is a 100% offline password & PIN generator (not a cloud vault), so built-in TOTP 2FA or Passkeys are not included. Pair it with any external authenticator app.',
        url: '/en/faq#no-totp-or-passkeys'
      },
      hi: {
        q: 'TOTP 2FA और Passkeys',
        a: 'डिजाइन के अनुसार FrankPass एक 100% ऑफलाइन पासवर्ड व PIN जनरेटर है, क्लाउड वॉल्ट नहीं, इसलिए इसमें इन-बिल्ट TOTP 2FA या Passkeys नहीं हैं। आप बाहरी ऑथेंटिकेटर ऐप साथ में उपयोग कर सकते हैं।',
        url: '/hi/faq#no-totp-or-passkeys'
      }
    },
    {
      id: 'offline',
      next: ['extension', 'pin', 'secret', 'trial', 'contact'],
      keys: ['offline', 'pwa', 'mobile', 'android', 'ios', 'iphone', 'install', 'ऑफलाइन', 'मोबाइल', 'इंस्टॉल', 'एंड्रॉइड'],
      en: {
        q: 'Mobile & Offline PWA',
        a: 'Native Android APK is on hold, but you can install FrankPass as a 100% offline PWA on Android, iOS, and desktop using Add to Home Screen.',
        url: '/en/install'
      },
      hi: {
        q: 'मोबाइल और ऑफलाइन PWA',
        a: 'नेटिव Android APK अभी होल्ड पर है, लेकिन आप Android, iOS और डेस्कटॉप पर Add to Home Screen से इसे 100% ऑफलाइन PWA के रूप में इंस्टॉल कर सकते हैं।',
        url: '/hi/install'
      }
    },
    {
      id: 'creator',
      next: ['pricing', 'trial', 'extension', 'secret', 'contact'],
      keys: ['affiliate', 'referral', 'commission', 'influencer', 'creator', 'partner', 'youtube', 'review', 'sponsor', 'एफिलिएट', 'रेफरल', 'इन्फ्लुएंसर', 'क्रिएटर', 'स्पॉन्सर'],
      en: {
        q: 'Creators & Affiliate Status',
        a: 'Our public affiliate/referral program is currently paused while we focus on product launches and community reviews. An in-house partner dashboard will launch after company registration. Tech & privacy creators can request a 1-Time Free Pro Review Code via @FrankPassVerifyBot on Telegram or frankbase.com/contact/.',
        url: 'https://t.me/FrankPassVerifyBot'
      },
      hi: {
        q: 'क्रिएटर्स और एफिलिएट स्थिति',
        a: 'पब्लिक एफिलिएट और रेफरल प्रोग्राम अभी अस्थायी रूप से बंद है। कंपनी रजिस्ट्रेशन के बाद हमारा इन-हाउस पार्टनर डैशबोर्ड लॉन्च होगा। टेक/प्राइवेसी क्रिएटर्स टेस्टिंग के लिए 1-Time Free Pro Code पाने हेतु Telegram (@FrankPassVerifyBot) या frankbase.com/contact/ पर संपर्क कर सकते हैं।',
        url: 'https://t.me/FrankPassVerifyBot'
      }
    },
    {
      id: 'contact',
      next: ['creator', 'pricing', 'trial', 'extension', 'offline'],
      keys: ['support', 'contact', 'email', 'bug', 'help', 'founder', 'direct', 'dm', 'सपोर्ट', 'संपर्क', 'ईमेल', 'संस्थापक', 'डायरेक्ट'],
      en: {
        q: 'Support & Direct Contact',
        a: 'FrankPass collects zero user data here. For fast direct replies from Master Manikant Yadav, chat with @FrankPassVerifyBot on Telegram or submit an inquiry at frankbase.com/contact/. Email (connect@mastermanikant.com) is available as a last resort (24-48h response).',
        url: 'https://frankbase.com/contact/'
      },
      hi: {
        q: 'सपोर्ट और सीधा संपर्क',
        a: 'FrankPass यहाँ कोई यूजर डेटा नहीं लेता। तेज जवाब और सीधे संपर्क के लिए Telegram पर @FrankPassVerifyBot से बात करें या frankbase.com/contact/ पर फॉर्म भरें। अंतिम विकल्प के रूप में connect@mastermanikant.com पर ईमेल कर सकते हैं (24-48 घंटे लग सकते हैं)।',
        url: 'https://frankbase.com/contact/'
      }
    }
  ];

  var DATA = {
    en: {
      title: 'FrankPass AI Help',
      subtitle: '100% Offline & Deterministic Guide',
      summary: 'Ask a question below, tap a quick topic, or jump straight to any FrankPass page:',
      readMoreBtn: 'How FrankPass works',
      readLessBtn: 'Show less',
      readMoreText: 'Unlike traditional cloud vaults, FrankPass stores 0 bytes on any server. It uses 1,000,000 PBKDF2-HMAC-SHA512 iterations in local RAM to mathematically recreate the exact same password or PIN every time from your Master Secret Key and platform name.',
      askPlaceholder: 'Ask: price, fp50, refund, pin, extension...',
      noMatch: 'No exact offline match found. Open the FAQ page or ask an External AI for deeper help.',
      extAiBtn: 'Ask with External AI',
      extAiUrl: '/en/understand-with-ai',
      changeLang: 'Language',
      openLink: 'Go to this page ->',
      currentTag: 'Current',
      categories: [
        {
          id: 'tools',
          label: 'Password & PIN Tools',
          hint: 'Deterministic generator, PINs & random passwords',
          items: [
            { label: 'Deterministic Generator', desc: 'Recreate the exact same strong password anytime without storing anything.', url: '/' },
            { label: 'Deterministic PIN', desc: 'Generate repeatable 4 to 8 digit ATM, UPI, and banking PINs offline.', url: '/en/pin' },
            { label: 'Random Password', desc: 'One-time high-entropy random passwords with Golden Base-32 clean mode.', url: '/en/random-password-generator' },
            { label: 'Browser Extension', desc: '1-click autofill (Ctrl+Shift+F) and Free Forever Instant Guest Mode.', url: '/en/extension' },
            { label: 'Offline Profile Manager', desc: 'Manage local encrypted profiles, emails, and offline backups.', url: '/en/profile' }
          ]
        },
        {
          id: 'privacy',
          label: 'Security & Offline Guides',
          hint: 'Zero-vault architecture, whitepaper & PWA install',
          items: [
            { label: 'Master Secret Key Guide', desc: 'Craft a strong, memorable Master Secret Key with 24+ examples.', url: '/en/secret-key-guide' },
            { label: 'Passphrase Science Guide', desc: 'Entropy math, XKCD passphrases, and domain normalization.', url: '/en/what-makes-a-password-strong-and-passphrase-guide' },
            { label: 'Invisible Vault Defense', desc: 'Protection against keyloggers, clipboard snooping, and cloud breaches.', url: '/en/where-password-managers-fail-and-invisible-vault' },
            { label: 'vs Cloud Password Vaults', desc: 'Architectural comparison between zero-storage math and cloud vaults.', url: '/en/frankpass-vs-cloud-password-vaults' },
            { label: 'Technical Whitepaper', desc: 'Cryptographic specification and MMY_constant math.', url: '/en/whitepaper' },
            { label: 'Install Offline (PWA)', desc: 'Install FrankPass on Android, iOS, or desktop to run offline.', url: '/en/install' }
          ]
        },
        {
          id: 'learn',
          label: 'Pricing, FAQ & Docs',
          hint: '44 FAQs, 230-country PPP pricing, legal & AI coach',
          items: [
            { label: 'Ask with External AI', desc: 'Launch ChatGPT, Gemini, Claude, or Perplexity with ready prompts.', url: '/en/understand-with-ai' },
            { label: 'Pricing & Lifetime Pass', desc: 'India ₹200-₹1,600 / Global $3-$25 PPP, 25%-50% Multi-PC, 1-PC 50% Social Share (FP50).', url: '/en/pricing' },
            { label: 'FAQ (44 Questions)', desc: 'Answers on security, trial, no-refund policy, and HWID licensing.', url: '/en/faq' },
            { label: 'Get Started & Docs', desc: 'Step-by-step onboarding and full technical documentation.', url: '/en/get-started' },
            { label: 'Documentation', desc: 'Detailed technical guide for web and extension usage.', url: '/en/docs' },
            { label: 'Master Resource Library', desc: 'Searchable sitemap of every FrankPass tool and article.', url: '/en/library' },
            { label: 'How It Stays Free', desc: 'Zero-server economics without selling user data.', url: '/en/how-frankpass-is-free-without-selling-data' },
            { label: 'About & Founder', desc: 'Mission and official profile of Master Manikant Yadav.', url: '/en/founder-mastermanikant' },
            { label: 'Legal & Refund Policy', desc: 'Zero-Data Privacy Policy, Terms, and Strict No-Refund rules.', url: '/en/legal' }
          ]
        }
      ]
    },
    hi: {
      title: 'FrankPass AI हेल्प',
      subtitle: '100% ऑफलाइन और डिटरमिनिस्टिक गाइड',
      summary: 'नीचे कोई सवाल पूछें, क्विक टॉपिक चुनें, या किसी भी पेज पर सीधे जाएं:',
      readMoreBtn: 'FrankPass कैसे काम करता है',
      readLessBtn: 'कम दिखाएं',
      readMoreText: 'पारंपरिक क्लाउड वॉल्ट के विपरीत FrankPass सर्वर पर 0 Bytes डेटा रखता है। यह लोकल RAM में 1,000,000 PBKDF2-HMAC-SHA512 राउंड के जरिए आपकी Master Secret Key और वेबसाइट के नाम से हर बार वही मजबूत पासवर्ड या PIN दोबारा बनाता है।',
      askPlaceholder: 'पूछें: कीमत, fp50, रिफंड, पिन, एक्सटेंशन...',
      noMatch: 'सीधा ऑफलाइन उत्तर नहीं मिला। नीचे FAQ पेज खोलें या External AI से पूछें।',
      extAiBtn: 'Ask with External AI',
      extAiUrl: '/hi/understand-with-ai',
      changeLang: 'भाषा',
      openLink: 'इस पेज पर जाएं ->',
      currentTag: 'मौजूदा पेज',
      categories: [
        {
          id: 'tools',
          label: 'पासवर्ड और PIN टूल्स',
          hint: 'डिटरमिनिस्टिक जनरेटर, पिन, एक्सटेंशन और प्रोफाइल',
          items: [
            { label: 'डिटरमिनिस्टिक जनरेटर', desc: 'बिना कुछ सेव किए अपनी सीक्रेट की और साइट नाम से हर बार वही पासवर्ड पाएं।', url: '/' },
            { label: 'डिटरमिनिस्टिक PIN', desc: 'अपनी सीक्रेट की से 4, 6 या 8 अंकों का ATM, UPI और बैंकिंग PIN ऑफलाइन बनाएं।', url: '/hi/pin' },
            { label: 'रैंडम पासवर्ड', desc: 'Golden Base-32 क्लीन मोड के साथ वन-टाइम रैंडम पासवर्ड बनाएं।', url: '/hi/random-password-generator' },
            { label: 'ब्राउज़र एक्सटेंशन', desc: '1-क्लिक ऑटो-फिल (Ctrl+Shift+F) और हमेशा मुफ्त Instant Guest Mode।', url: '/hi/extension' },
            { label: 'ऑफलाइन प्रोफाइल मैनेजर', desc: 'लोकल एन्क्रिप्टेड प्रोफाइल, ईमेल और ऑफलाइन बैकअप मैनेज करें।', url: '/hi/profile' }
          ]
        },
        {
          id: 'privacy',
          label: 'प्राइवेसी और ऑफलाइन गाइड',
          hint: 'जीरो-वॉल्ट सुरक्षा, व्हाइटपेपर और PWA इंस्टॉल',
          items: [
            { label: 'सीक्रेट की गाइड', desc: '24+ उदाहरणों के साथ मजबूत मास्टर सीक्रेट की बनाने के नियम।', url: '/hi/secret-key-guide' },
            { label: 'पासफ्रेज विज्ञान गाइड', desc: 'एन्ट्रॉपी गणित, XKCD पासफ्रेज और डोमेन नॉर्मलाइजेशन।', url: '/hi/what-makes-a-password-strong-and-passphrase-guide' },
            { label: 'इनविजिबल वॉल्ट सुरक्षा', desc: 'कीलॉगर, क्लिपबोर्ड स्नूपिंग और क्लाउड ब्रीच से बचाव।', url: '/hi/where-password-managers-fail-and-invisible-vault' },
            { label: 'क्लाउड वॉल्ट से तुलना', desc: 'जीरो-स्टोरेज गणित और पारंपरिक क्लाउड वॉल्ट के बीच अंतर।', url: '/hi/frankpass-vs-cloud-password-vaults' },
            { label: 'टेक्निकल व्हाइटपेपर', desc: 'क्रिप्टोग्राफिक स्पेसिफिकेशन और MMY_constant गणित।', url: '/hi/whitepaper' },
            { label: 'ऑफलाइन इंस्टॉल (PWA)', desc: 'Android, iOS या डेस्कटॉप पर बिना इंटरनेट चलाने के लिए इंस्टॉल करें।', url: '/hi/install' }
          ]
        },
        {
          id: 'learn',
          label: 'कीमत, FAQ और डॉक्स',
          hint: '44 FAQ, 230-देश PPP प्राइसिंग, नियम और AI कोच',
          items: [
            { label: 'Ask with External AI', desc: 'तैयार प्रॉम्प्ट्स के साथ ChatGPT, Gemini या Claude पर समझें।', url: '/hi/understand-with-ai' },
            { label: 'मूल्य निर्धारण (Pricing)', desc: 'भारत ₹200-₹1,600 / ग्लोबल $3-$25 PPP, 25%-50% Multi-PC और 1-PC 50% (FP50)।', url: '/hi/pricing' },
            { label: 'FAQ (44 प्रश्न)', desc: 'सुरक्षा, 30-दिन ट्रायल, नो-रिफंड और HWID लाइसेंस के उत्तर।', url: '/hi/faq' },
            { label: 'शुरुआत गाइड (Get Started)', desc: 'वेब, एक्सटेंशन और PWA शुरू करने की आसान गाइड।', url: '/hi/get-started' },
            { label: 'डॉक्यूमेंटेशन (Docs)', desc: 'वेब और एक्सटेंशन उपयोग की तकनीकी गाइड।', url: '/hi/docs' },
            { label: 'मास्टर लाइब्रेरी', desc: 'सभी टूल्स और सुरक्षा लेख एक ही जगह खोजें।', url: '/hi/library' },
            { label: 'हमेशा फ्री मॉडल', desc: 'बिना डेटा बेचे और $0 सर्वर खर्च के यह फ्री कैसे रहता है।', url: '/hi/how-frankpass-is-free-without-selling-data' },
            { label: 'संस्थापक परिचय', desc: 'Master Manikant Yadav का आधिकारिक परिचय।', url: '/hi/founder-mastermanikant' },
            { label: 'कानूनी व रिफंड नीति', desc: 'Zero-Data Privacy Policy, शर्तें और Strict No-Refund नियम।', url: '/hi/legal' }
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
    '@media (max-width:768px){#fp-ai-chatbot-root{bottom:78px;right:14px}#fp-ai-drawer{bottom:128px;right:14px;left:14px;width:auto;max-width:390px;margin-left:auto}}',
    '#fp-ai-drawer{position:fixed;bottom:72px;right:18px;width:min(390px,calc(100vw - 32px));height:min(560px,calc(100vh - 100px));display:none;flex-direction:column;border-radius:18px;border:1px solid var(--border,rgba(148,163,184,.3));background:var(--card-glass-bg,var(--bg-primary,#0f172a));color:var(--text-primary,#f8fafc);box-shadow:0 18px 48px rgba(0,0,0,.35);backdrop-filter:blur(16px);overflow:hidden;overscroll-behavior:contain}',
    '#fp-ai-drawer.open{display:flex}',
    '.fp-ai-head{flex-shrink:0;display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-bottom:1px solid var(--border,rgba(148,163,184,.2))}',
    '.fp-ai-title{font-weight:800;font-size:15px;margin:0}',
    '.fp-ai-sub{font-size:11px;opacity:.75;margin:2px 0 0}',
    '.fp-ai-close{background:transparent;border:none;color:inherit;font-size:20px;line-height:1;cursor:pointer;padding:4px 8px;border-radius:8px}',
    '.fp-ai-body{flex:1;min-height:0;padding:13px 16px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:10px;font-size:13.5px;line-height:1.45}',
    '.fp-ai-msg{padding:10px 12px;border-radius:12px;background:var(--bg-secondary,rgba(148,163,184,.12));border:1px solid var(--border,rgba(148,163,184,.18))}',
    '.fp-ai-readmore-btn{margin-top:6px;padding:0;background:none;border:none;color:var(--accent,#38bdf8);font-size:12px;font-weight:700;cursor:pointer;text-decoration:underline}',
    '.fp-ai-readmore-text{margin-top:8px;font-size:12.5px;opacity:.9;line-height:1.5;border-top:1px solid var(--border,rgba(148,163,184,.2));padding-top:8px}',
    '.fp-ai-btns{display:flex;flex-wrap:wrap;gap:8px}',
    '.fp-ai-btn{padding:8px 12px;border-radius:10px;border:1px solid var(--border,rgba(148,163,184,.3));background:transparent;color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;text-align:left;transition:background .15s;text-decoration:none;display:inline-flex;align-items:center;gap:6px}',
    '.fp-ai-btn:hover{background:var(--bg-secondary,rgba(148,163,184,.18))}',
    '.fp-ai-btn.primary{background:var(--accent,#2563eb);color:#fff;border-color:transparent;justify-content:center}',
    '.fp-ai-ext-cta{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 13px;border-radius:12px;background:linear-gradient(135deg,rgba(99,102,241,.22),rgba(37,99,235,.28));border:1px solid rgba(129,140,248,.45);color:inherit;text-decoration:none;font-weight:700;font-size:13px;flex-shrink:0;transition:transform .12s ease,background .15s ease}',
    '.fp-ai-ext-cta:hover{transform:translateY(-1px);background:linear-gradient(135deg,rgba(99,102,241,.32),rgba(37,99,235,.38))}',
    '.fp-ai-ext-sub{font-size:11px;font-weight:500;opacity:.82;margin-top:2px}',
    '.fp-ai-search{width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;border:1px solid var(--border,rgba(148,163,184,.32));background:var(--bg-secondary,rgba(15,23,42,.55));color:inherit;font-size:13px;outline:none}',
    '.fp-ai-search:focus{border-color:var(--accent,#6366f1)}',
    '.fp-ai-chips{display:flex;flex-wrap:wrap;gap:6px}',
    '.fp-ai-chip{padding:5px 9px;border-radius:999px;border:1px solid var(--border,rgba(148,163,184,.28));background:var(--bg-secondary,rgba(148,163,184,.1));color:inherit;font-size:11.5px;font-weight:600;cursor:pointer}',
    '.fp-ai-chip:hover,.fp-ai-chip.active{background:var(--accent,#2563eb);color:#fff;border-color:transparent}',
    '.fp-ai-ans{padding:10px 12px;border-radius:12px;background:rgba(37,99,235,.14);border:1px solid rgba(99,102,241,.35);font-size:12.5px;line-height:1.5}',
    '.fp-ai-ans-title{font-weight:800;font-size:13px;margin-bottom:4px}',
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
    '.fp-ai-item-link{display:inline-block;font-size:12px;font-weight:700;color:var(--accent,#38bdf8);text-decoration:none;margin-top:5px}',
    '.fp-ai-item-link:hover{text-decoration:underline}',
    '.fp-ai-next-wrap{margin-top:9px;padding-top:8px;border-top:1px dashed var(--border,rgba(148,163,184,.28))}',
    '.fp-ai-next-label{font-size:11px;font-weight:700;opacity:.8;margin-bottom:6px}',
    '.fp-ai-foot{flex-shrink:0;display:flex;flex-direction:column;gap:7px;padding:10px 14px;border-top:1px solid var(--border,rgba(148,163,184,.2));background:var(--bg-secondary,rgba(15,23,42,.35))}',
    '.fp-ai-foot-row{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%}',
    '.fp-ai-foot-exit{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:11px;opacity:.92}',
    '.fp-ai-foot-exit a{color:var(--accent,#38bdf8);font-weight:700;text-decoration:none}',
    '.fp-ai-foot-exit a:hover{text-decoration:underline}'
  ].join('');
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.id = 'fp-ai-chatbot-root';
  root.innerHTML = [
    '<div id="fp-ai-drawer" role="dialog" aria-label="FrankPass Navigation Assistant">',
    '  <div class="fp-ai-head">',
    '    <div><div class="fp-ai-title" id="fp-ai-title">FrankPass AI Help</div><div class="fp-ai-sub" id="fp-ai-sub">100% Offline & Deterministic</div></div>',
    '    <div style="display:flex;align-items:center;gap:4px">',
    '      <button type="button" class="fp-ai-close" id="fp-ai-head-lang" aria-label="Change Language" title="Change Language" style="display:inline-flex;align-items:center;justify-content:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg></button>',
    '      <button type="button" class="fp-ai-close" id="fp-ai-close" aria-label="Close">&times;</button>',
    '    </div>',
    '  </div>',
    '  <div class="fp-ai-body" id="fp-ai-body"></div>',
    '  <div class="fp-ai-foot" id="fp-ai-foot"></div>',
    '</div>',
    '<div id="fp-ai-fab-wrap">',
    '  <button type="button" id="fp-ai-fab" aria-label="Open AI Navigation Assistant"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg><span>AI Help</span></button>',
    '  <button type="button" id="fp-ai-fab-min" aria-label="Minimize AI Help">&times;</button>',
    '</div>'
  ].join('');
  document.body.appendChild(root);

  var drawer = document.getElementById('fp-ai-drawer');
  var body = document.getElementById('fp-ai-body');
  var foot = document.getElementById('fp-ai-foot');
  var titleEl = document.getElementById('fp-ai-title');
  var subEl = document.getElementById('fp-ai-sub');
  var fab = document.getElementById('fp-ai-fab');
  var closeBtn = document.getElementById('fp-ai-close');
  var headLangBtn = document.getElementById('fp-ai-head-lang');

  var currentPath = window.location.pathname || '/';
  var state = { lang: null, openCat: null, readMore: false, query: '', activeChip: -1 };

  headLangBtn.onclick = function () {
    state.lang = state.lang === 'en' ? 'hi' : (state.lang === 'hi' ? 'en' : null);
    state.openCat = null;
    state.readMore = false;
    state.query = '';
    state.activeChip = -1;
    render();
  };

  function getExternalAiUrl() {
    if (state.lang === 'hi' || (!state.lang && currentPath.indexOf('/hi/') === 0)) {
      return '/hi/understand-with-ai';
    }
    return '/en/understand-with-ai';
  }

  function createExternalAiCta(isHindi) {
    var a = document.createElement('a');
    a.className = 'fp-ai-ext-cta';
    a.href = getExternalAiUrl();
    a.innerHTML = '<div><div>Ask with External AI</div><div class="fp-ai-ext-sub">' +
      (isHindi ? 'ChatGPT, Gemini, Claude से सीधे पूछें' : 'Launch ChatGPT, Gemini, Claude & Perplexity') +
      '</div></div><span>&rarr;</span>';
    return a;
  }

  function matchQa(queryText) {
    var q = (queryText || '').toLowerCase().trim();
    if (!q) return null;
    var best = null;
    var bestScore = 0;
    QA_BANK.forEach(function (entry) {
      var score = 0;
      entry.keys.forEach(function (k) {
        if (q.indexOf(k) !== -1) score += k.length >= 5 ? 2 : 1;
      });
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });
    return best;
  }

  function getQaIndexById(id) {
    for (var i = 0; i < QA_BANK.length; i++) {
      if (QA_BANK[i].id === id) return i;
    }
    return -1;
  }

  function getInitialChipIds() {
    var p = (currentPath || '/').toLowerCase();
    if (p.indexOf('pricing') !== -1) return ['pricing', 'trial', 'coupon', 'extension', 'contact'];
    if (p.indexOf('extension') !== -1) return ['extension', 'trial', 'secret', 'pricing', 'contact'];
    if (p.indexOf('pin') !== -1) return ['pin', 'secret', 'extension', 'offline', 'contact'];
    if (p.indexOf('install') !== -1) return ['offline', 'extension', 'secret', 'trial', 'contact'];
    if (p.indexOf('secret-key') !== -1) return ['secret', 'pin', 'extension', 'offline', 'contact'];
    if (p.indexOf('faq') !== -1 || p.indexOf('legal') !== -1) return ['trial', 'coupon', 'totp', 'creator', 'contact'];
    return ['pricing', 'extension', 'pin', 'trial', 'contact'];
  }

  function renderFooter(isLangSelected) {
    foot.innerHTML = '';
    var row = document.createElement('div');
    row.className = 'fp-ai-foot-row';

    var extBtn = document.createElement('a');
    extBtn.className = 'fp-ai-btn primary';
    extBtn.href = getExternalAiUrl();
    extBtn.style.flex = '1';
    extBtn.innerHTML = '<span>Ask with External AI</span><span>&rarr;</span>';
    row.appendChild(extBtn);

    if (isLangSelected) {
      var t = DATA[state.lang];
      var langBtn = document.createElement('button');
      langBtn.type = 'button';
      langBtn.className = 'fp-ai-btn';
      langBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg><span>' + t.changeLang + '</span>';
      langBtn.onclick = function () {
        state.lang = null;
        state.openCat = null;
        state.readMore = false;
        state.query = '';
        state.activeChip = -1;
        render();
      };
      row.appendChild(langBtn);
    }
    foot.appendChild(row);

    var isHi = state.lang === 'hi' || (!state.lang && currentPath.indexOf('/hi/') === 0);
    var exitRow = document.createElement('div');
    exitRow.className = 'fp-ai-foot-exit';
    exitRow.innerHTML = '<span>' + (isHi ? 'अन्य जानकारी के लिए:' : 'For other details:') + '</span>' +
      '<a href="https://t.me/FrankPassVerifyBot" target="_blank" rel="noopener noreferrer">Telegram Bot</a>' +
      '<span>|</span>' +
      '<a href="https://frankbase.com/contact/" target="_blank" rel="noopener noreferrer">Contact Us</a>';
    foot.appendChild(exitRow);
  }

  function render() {
    body.innerHTML = '';
    if (!state.lang) {
      var isHiPath = currentPath.indexOf('/hi/') === 0;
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
        b.onclick = function () {
          state.lang = pair[0];
          state.openCat = null;
          state.readMore = false;
          state.query = '';
          state.activeChip = -1;
          render();
        };
        wrap.appendChild(b);
      });
      body.appendChild(wrap);
      body.appendChild(createExternalAiCta(isHiPath));
      renderFooter(false);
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

    var searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'fp-ai-search';
    searchInput.placeholder = t.askPlaceholder;
    searchInput.value = state.query;

    var ansSlot = document.createElement('div');
    function renderAnswer() {
      ansSlot.innerHTML = '';
      var selected = null;
      if (state.activeChip >= 0 && QA_BANK[state.activeChip]) {
        selected = QA_BANK[state.activeChip];
      } else if (state.query.trim()) {
        selected = matchQa(state.query);
      }

      if (selected) {
        var localized = selected[state.lang];
        var box = document.createElement('div');
        box.className = 'fp-ai-ans';
        box.innerHTML = '<div class="fp-ai-ans-title">' + localized.q + '</div><div>' + localized.a + '</div><a class="fp-ai-item-link" href="' + localized.url + '">' + t.openLink + '</a>';

        if (selected.next && selected.next.length) {
          var nextWrap = document.createElement('div');
          nextWrap.className = 'fp-ai-next-wrap';
          var nextLabel = document.createElement('div');
          nextLabel.className = 'fp-ai-next-label';
          nextLabel.textContent = state.lang === 'hi' ? 'अगला संभावित कदम चुनें:' : 'Suggested next steps:';
          nextWrap.appendChild(nextLabel);

          var nextChips = document.createElement('div');
          nextChips.className = 'fp-ai-chips';
          selected.next.forEach(function (nextId) {
            var nextIdx = getQaIndexById(nextId);
            if (nextIdx < 0) return;
            var nBtn = document.createElement('button');
            nBtn.type = 'button';
            nBtn.className = 'fp-ai-chip';
            nBtn.textContent = QA_BANK[nextIdx][state.lang].q;
            nBtn.onclick = function () {
              state.activeChip = nextIdx;
              state.query = '';
              render();
            };
            nextChips.appendChild(nBtn);
          });
          nextWrap.appendChild(nextChips);
          box.appendChild(nextWrap);
        }

        ansSlot.appendChild(box);
      } else if (state.query.trim()) {
        var miss = document.createElement('div');
        miss.className = 'fp-ai-ans';
        miss.innerHTML = '<div>' + t.noMatch + '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px;">' +
          '<a class="fp-ai-item-link" href="' + (state.lang === 'hi' ? '/hi/faq' : '/en/faq') + '">FAQ &rarr;</a>' +
          '<a class="fp-ai-item-link" href="https://t.me/FrankPassVerifyBot" target="_blank" rel="noopener noreferrer">Telegram Bot &rarr;</a>' +
          '<a class="fp-ai-item-link" href="https://frankbase.com/contact/" target="_blank" rel="noopener noreferrer">Contact Form &rarr;</a>' +
          '</div>';
        ansSlot.appendChild(miss);
      }
    }

    searchInput.oninput = function () {
      state.query = searchInput.value;
      state.activeChip = -1;
      renderAnswer();
    };
    body.appendChild(searchInput);

    var chips = document.createElement('div');
    chips.className = 'fp-ai-chips';
    getInitialChipIds().forEach(function (chipId) {
      var idx = getQaIndexById(chipId);
      if (idx < 0) return;
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'fp-ai-chip' + (state.activeChip === idx ? ' active' : '');
      chip.textContent = QA_BANK[idx][state.lang].q;
      chip.onclick = function () {
        state.activeChip = state.activeChip === idx ? -1 : idx;
        state.query = '';
        render();
      };
      chips.appendChild(chip);
    });
    body.appendChild(chips);
    renderAnswer();
    body.appendChild(ansSlot);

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

    renderFooter(true);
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
