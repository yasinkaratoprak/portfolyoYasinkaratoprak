# yasinkaratoprak.com

Personal site — static, built with [Astro](https://astro.build), served by Cloudflare (Workers static assets).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

## Editing content

Everything on the page comes from these files; no page markup needs to change.

| What | Where |
| --- | --- |
| Name, links, contact form endpoint | `src/data/site.ts` |
| Projects (Selected work) | `src/data/projects.ts` |
| Certifications | `src/data/certifications.ts` — only `status: 'earned'` is shown |
| Talks & workshops | `src/data/talks.ts` |
| Interface text (EN/TR) | `src/i18n/ui.ts` |

**Dates** (`issued`, `date`) are optional; leave them out until known and they are simply not shown.

## Deploying

`wrangler.jsonc` runs `npm run build` and serves `./dist`. Pushing to `master` deploys if the repository
is connected to Cloudflare. Security headers live in `public/_headers` (strict CSP: no inline scripts or
styles — keep `inlineStylesheets: 'never'` in `astro.config.mjs`).
