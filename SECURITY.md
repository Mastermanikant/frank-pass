# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `5.x` (`5.0.1`+) | Yes |
| `< 5.0` | No |

## Reporting a Vulnerability

If you discover a security vulnerability in FrankPass (cryptography, DOM XSS, CSP, local vault encryption, or service worker), please **do NOT open a public GitHub issue**.

Instead, report it privately via one of these channels:
1. **GitHub Private Vulnerability Reporting:** Use the "Report a vulnerability" button in the **Security** tab of this repository.
2. **Official Security Contact:** Email `connect@mastermanikant.com` or `support@frankpass.com` with:
   - Affected file/URL and line number
   - Clear reproduction steps or proof-of-concept
   - Impact assessment

## Cryptographic Invariant

`public/js/frankpass-core.js` (`v1`) is frozen to preserve deterministic output across all devices. Any security patch must preserve all 124 Golden Vectors (`npm test`).
