# FrankPass (Frank-Pass) - Cloudless Deterministic Password & PIN Generator

[![Live Site](https://img.shields.io/badge/Live%20Site-frankpass.com-10b981?style=flat-square)](https://frankpass.com)
[![Version](https://img.shields.io/badge/Version-5.0.1-6366f1?style=flat-square)](https://frankpass.com/en/whitepaper)
[![Zero Storage](https://img.shields.io/badge/Cloud%20Storage-0%20Bytes-0ea5e9?style=flat-square)](https://frankpass.com/en/how-frankpass-is-free-without-selling-data)
[![License](https://img.shields.io/badge/License-Source--Available%20Audit-f59e0b?style=flat-square)](./LICENSE)

**FrankPass** (also searched as **Frank-Pass** or **Frank Pass**; official repository `Mastermanikant/frank-pass`) is a zero-storage, offline-first deterministic password and banking PIN generator built by **Master Manikant Yadav** (`मास्टर मणिकान्त यादव`). Instead of storing passwords in centralized cloud databases, FrankPass derives identical passwords and 4/6-digit PINs on demand in client-side RAM using **1,000,000 PBKDF2-HMAC-SHA512 iterations** via the native Web Cryptography API.

> **Sole Live Host:** [https://frankpass.com](https://frankpass.com) (hosted on Cloudflare Pages). GitHub Pages (`*.github.io`) is intentionally disabled (`Source: None`) to maintain strict security headers and canonical SEO.

---

## Why FrankPass vs Cloud Password Managers

| Feature | FrankPass | Cloud Password Managers |
| :--- | :--- | :--- |
| **Cloud Storage** | **0 Bytes** (Stateless math) | Encrypted vault stored on servers |
| **Account / Login Required** | **None** | Email + Master Password |
| **Offline Recovery** | Works offline on any device | Requires synced vault file |
| **Key Derivation** | `1,000,000` PBKDF2-HMAC-SHA512 | Varies by vendor |
| **Extension Autofill** | Zero-clipboard DOM injection (`Ctrl+Shift+F`) | Often touches OS clipboard |

---

## Core Capabilities & Verified Platforms

- **Web App & Offline PWA ([EN](https://frankpass.com/) | [HI](https://frankpass.com/hi/)):** Works on all modern desktop & mobile browsers (Windows, macOS, Linux, Android, iOS).
- **Deterministic ATM & UPI PIN Generator ([EN](https://frankpass.com/en/pin) | [HI](https://frankpass.com/hi/pin)):** Generates 4-digit and 6-digit numeric PINs using a dedicated cryptographic salt context.
- **Random Password Generator ([EN](https://frankpass.com/en/random-password-generator) | [HI](https://frankpass.com/hi/random-password-generator)):** 100% offline WebCrypto CSPRNG with Golden Base-32 Clean Mode (removes ambiguous `0/O`, `1/I/l`, `5/S`, `B`).
- **Browser Extension ([EN](https://frankpass.com/en/extension) | [HI](https://frankpass.com/hi/extension)):** Officially verified live on **Windows (Google Chrome & Microsoft Edge)**. macOS, Linux, and Firefox compatibility is currently untested.
- **Standalone Offline HTML (`public/frankpass-offline.html`):** Single air-gapped HTML file with 0 external scripts, 0 analytics, Password + PIN generator modes, and optional AES-GCM encrypted self-export (free `$0` on GitHub; `$0+` Pay What You Want on Dodo via `store.frankbase.com`).
- **AI & Machine-Readable Discovery:** [`llms.txt`](https://frankpass.com/llms.txt) | [`llms-full.txt`](https://frankpass.com/llms-full.txt) | [`pricing.json`](https://frankpass.com/pricing.json) (230 countries, fixed integer PPP) | [`ai-catalog.json`](https://frankpass.com/ai-catalog.json).

---

## Sovereign Pricing Summary (Optional Pro)

Core password/PIN generation and Extension Guest Mode are **100% Free Forever**. Optional Pro hardware-bound local profiles include a **30-Day Zero-PII Offline Free Trial** and fixed integer PPP pricing across **230 countries** (e.g., India `₹400`, US `$25`):
- **1 PC:** `20%` off with `PRIVACY20` (Dead/Burnt PC replacement or Social Share: `50%` off via `FP50`).
- **Progressive Multi-PC Auto-Discount (2 to 15 PCs):** 2 PCs `25%`, 3 PCs `30%`, 4 PCs `35%`, 5 PCs `40%`, 6 PCs `42%`, 7 PCs `44%`, 8 PCs `46%`, 9 PCs `48%`, 10 to 15 PCs `50%` fixed.

---

## Verify Live Code Matches GitHub (`SHA-256`)

This repository is **Public** so anyone can audit the exact cryptographic code running on `https://frankpass.com`.

```bash
# 1. Hash of the live production file
curl -sSf https://frankpass.com/js/frankpass-core.js | sha256sum

# 2. Hash of the local repository file
sha256sum public/js/frankpass-core.js
```

Both hashes must be 100% identical.

---

## Contributing Policy (Translations Only)

To protect cryptographic integrity and user trust, **only language translations and minor documentation/typo fixes** are open to community Pull Requests. Core JavaScript, cryptographic logic, UI, and unsolicited feature PRs are closed to outside contributors. See [CONTRIBUTING.md](./CONTRIBUTING.md) and [SECURITY.md](./SECURITY.md).

---

## License

Copyright (c) 2026 Master Manikant Yadav. Released under the **Source-Available Audit & Security Verification License** ([LICENSE](./LICENSE)). Personal offline use and security auditing are permitted; unauthorized hosting, mirroring, or commercial redistribution is strictly prohibited.
