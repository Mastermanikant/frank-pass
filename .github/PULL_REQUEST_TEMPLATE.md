## Pull Request Summary
<!-- Note: FrankPass only accepts language translations and minor doc/typo fixes. Unsolicited feature PRs or core/crypto/UI changes are not accepted. -->

- **Related Issue:** #<!-- issue number or N/A -->
- **Change Type:** `translation` / `docs` / `typo`
- **Files Changed:**
  - `path/to/file`

## Scope & Safety Checklist
- [ ] This PR is strictly a language translation or minor doc/typo fix.
- [ ] Zero changes to `public/js/` crypto logic (`frankpass-core.js`, `frankpass-vault.js`), `_headers`, `_redirects`, or `.github/workflows/`.
- [ ] Zero em-dash (`U+2014`) characters and zero personal/private email addresses.
- [ ] Links and bilingual parity (`/en/` and `/hi/`) checked where applicable.

## Verification
- [ ] `node scripts/ci_gatekeeper.js` passes cleanly.
- [ ] `npm test` passes cleanly.
- [ ] Visual check done (if HTML/text layout changed).
