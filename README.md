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
| Name, links, contact form endpoint, Turnstile site key | `src/data/site.ts` |
| Projects (Selected work) | `src/data/projects.ts` |
| Certifications | `src/data/certifications.ts` — only `status: 'earned'` is shown |
| Talks & workshops | `src/data/talks.ts` |
| Interface text (EN/TR) | `src/i18n/ui.ts` |

**Dates** (`issued`, `date`) are optional; leave them out until known and they are simply not shown.

## Contact form

`worker/index.js` handles `POST /api/contact`: it checks the honeypot and field limits, verifies the
Cloudflare Turnstile token (server-side, hostname-checked) and sends the message with the Email Routing
`send_email` binding, with `Reply-To` set to the sender. Everything else is served from `./dist`.

Secrets (never committed):

```sh
npx wrangler secret put TURNSTILE_SECRET   # Turnstile widget secret key
npx wrangler secret put CONTACT_TO         # a verified Email Routing destination address
npx wrangler secret put CONTACT_FALLBACK   # second verified address, used only if CONTACT_TO fails
```

`contact@yasinkaratoprak.com` is routed to this Worker's `email()` handler, which forwards to
`CONTACT_TO` (or `CONTACT_FALLBACK` if that fails).

## Deploying

`npx wrangler deploy` runs `npm run build`, serves `./dist` and deploys the Worker. Pushing to `master` deploys if the repository
is connected to Cloudflare. Security headers live in `public/_headers` (strict CSP: no inline scripts or
styles — keep `inlineStylesheets: 'never'` in `astro.config.mjs`).
