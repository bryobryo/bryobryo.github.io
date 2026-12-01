# Rekjo / Hexo Butterfly

Active website source. The repository root retains the previous Astro source.

Use Node.js 24, then run `npm ci` and `npm run build` here. Output: `public-butterfly-restored/`. Preview with `npm run server`.

Build with `TZ=Asia/Shanghai` to keep the dates in legacy front matter aligned with the original article URLs. The publishing workflow sets this explicitly.

The standard Butterfly package is installed from the lockfile; no theme fork is used. Existing Astro article URLs redirect to their Hexo counterparts.
