01_Website_App - FrankPass Live Website Code
==============================================
Is folder mein frankpass.com ki poori live website aur uska apna Git repository hai:

- public/        : Cloudflare Pages deployable static site (en/, hi/, css/, js/, icons/, 404.html, index.html).
- scripts/       : CI gatekeeper (ci_gatekeeper.js), SEO audits, aur golden-vector tests.
- docs/          : Technical architecture aur prior-art documentation.
- data_staging/  : Platform catalog aur dataset staging files.
- package.json   : npm test (runs ci_gatekeeper.js) aur project metadata.
- wrangler.toml  : Cloudflare Pages configuration (name = "frankpass", dir = "./public").
- .gitignore     : Git ignore rules (website repo ke liye yahin rakhna zaroori hai).
