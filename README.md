# FrankPass - Cloudless Deterministic Password & PIN Generator

[![Live Site](https://img.shields.io/badge/Live%20Site-frankpass.com-10b981?style=flat-square)](https://frankpass.com)
[![Version](https://img.shields.io/badge/Version-5.0.1-6366f1?style=flat-square)](https://frankpass.com/en/whitepaper)
[![Zero Storage](https://img.shields.io/badge/Cloud%20Storage-0%20Bytes-0ea5e9?style=flat-square)](https://frankpass.com/en/how-frankpass-is-free-without-selling-data)
[![License](https://img.shields.io/badge/License-Source--Available%20Audit-f59e0b?style=flat-square)](./LICENSE)

**FrankPass** is a zero-storage, offline-first deterministic password and banking PIN generator built by **Master Manikant Yadav** (`मास्टर मणिकान्त यादव`). Instead of storing passwords in centralized cloud databases, FrankPass derives identical passwords and 4/6-digit PINs on demand in client-side RAM using **1,000,000 PBKDF2-HMAC-SHA512 iterations** via the native Web Cryptography API.

> **Sole Live Host:** [https://frankpass.com](https://frankpass.com) (hosted on Cloudflare Pages). GitHub Pages (`*.github.io`) is intentionally disabled (`Source: None`) to maintain strict security headers and canonical SEO.

---

## Core Capabilities

- **Stateless Password Generator ([EN](https://frankpass.com/) | [HI](https://frankpass.com/hi/)):** Derives reproducible passwords from `Platform + Username + Master Secret Key + Variation` with zero server requests.
- **Deterministic ATM & UPI PIN Generator ([EN](https://frankpass.com/en/pin) | [HI](https://frankpass.com/hi/pin)):** Generates 4-digit and 6-digit numeric PINs using a dedicated cryptographic salt context.
- **Random Password Generator ([EN](https://frankpass.com/en/random-password-generator) | [HI](https://frankpass.com/hi/random-password-generator)):** 100% offline WebCrypto CSPRNG with Golden Base-32 Clean Mode (removes ambiguous `0/O`, `1/I/l`, `5/S`, `B`).
- **Offline PWA & Encrypted Local Vault:** Optional AES-GCM-256 local vault with 4-digit or 6-digit PIN, WebAuthn `prf` biometrics (where supported), 5-minute auto-lock, and double-layer encrypted backup parity with the FrankPass Browser Extension.
- **Browser Extension ([EN](https://frankpass.com/en/extension) | [HI](https://frankpass.com/hi/extension)):** Verified live on Windows (Google Chrome & Microsoft Edge) with 100% Free Forever Guest Mode (`Ctrl+Shift+F` zero-clipboard autofill).
- **AI & Machine-Readable Discovery:** [`llms.txt`](https://frankpass.com/llms.txt) | [`llms-full.txt`](https://frankpass.com/llms-full.txt) | [`pricing.json`](https://frankpass.com/pricing.json) (230 countries, fixed integer PPP) | [`ai-catalog.json`](https://frankpass.com/ai-catalog.json).

---

## Verify Live Code Matches GitHub (`SHA-256`)

This repository is **Public** so anyone can audit the exact cryptographic code running on `https://frankpass.com`. To verify that the live site serves the exact unmodified `frankpass-core.js` from this repository:

```bash
# 1. Hash of the live production file
curl -sSf https://frankpass.com/js/frankpass-core.js | sha256sum

# 2. Hash of the local repository file
sha256sum public/js/frankpass-core.js
```

Both hashes must be 100% identical.

---

## Repository Structure

```text
01_Website_App/
├── public/                 # Static production site deployed to Cloudflare Pages
│   ├── index.html          # English root generator (/)
│   ├── en/                 # English guides, tools, library, whitepaper, pricing
│   ├── hi/                 # Hindi (Devanagari) mirror (/hi/)
│   ├── js/                 # Client-side crypto (frankpass-core.js), vault, UI
│   ├── css/                # Stylesheets (style.css / style.min.css)
│   ├── service-worker.js   # Offline PWA cache
│   ├── _headers            # Cloudflare security & CSP headers
│   └── _redirects          # Canonical 301 redirect rules
├── scripts/                # CI Gatekeeper & Golden Vector tests (npm test)
├── docs/                   # Prior art manifest & architecture specs
└── .github/                # CODEOWNERS, PR/Issue templates & CI workflows
```

---

## Contributing Policy (Translations Only)

To protect cryptographic integrity and user trust, **only language translations and minor documentation/typo fixes** are open to community Pull Requests. Core JavaScript, cryptographic logic, UI, and unsolicited feature PRs are closed to outside contributors. See [CONTRIBUTING.md](./CONTRIBUTING.md) and [SECURITY.md](./SECURITY.md) before opening an issue or PR.

---

## License

Copyright (c) 2026 Master Manikant Yadav. Released under the **Source-Available Audit & Security Verification License** ([LICENSE](./LICENSE)). Personal offline use and security auditing are permitted; unauthorized hosting, mirroring, or commercial redistribution is strictly prohibited.
