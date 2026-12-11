# Contributing to FrankPass

Thank you for your interest in **FrankPass**!

## Strict Scope: Translations & Minor Documentation Fixes Only

To protect cryptographic stability and prevent supply-chain tampering, **this repository only accepts Pull Requests for**:
1. **New language translations** (for example, adding a new localized directory like `/es/`, `/fr/`, `/bn/`, `/mr/` matching `/en/` structure).
2. **Translation accuracy or typo/clarity fixes** in existing localized pages.

**We do NOT accept unsolicited PRs** for new features, UI redesigns, JavaScript changes, cryptographic changes, `.github/` workflow edits, or `_headers`/`_redirects` modifications. Such PRs will be closed automatically.

---

## How to Contribute a Language Translation

1. **Fork** this repository (`Mastermanikant/frank-pass`) and create a branch (e.g., `translate/es`).
2. Copy the structure of `public/en/` into your language folder (e.g., `public/<lang>/`) and translate naturally in context (never literal machine translation).
3. Ensure:
   - All internal links point to your language folder (e.g., `/<lang>/...`).
   - Zero em-dash (`U+2014`) characters; use `-`, `:`, or `,`.
   - Zero edits to `public/js/`, `public/css/`, `.github/`, `public/_headers`, or `public/_redirects`.
4. Run `npm test` locally to verify all CI Gatekeeper checks pass.
5. Open a **Pull Request** using the PR template.

## Translator Recognition & Credit

Once your translation PR is reviewed and merged by `@Mastermanikant`:
- Your GitHub handle (`@username`) is recorded permanently in the merged PR and GitHub Contributors graph.
- You are credited in [CONTRIBUTORS.md](./CONTRIBUTORS.md) and in the footer/about credit of the translated pages you contributed.
