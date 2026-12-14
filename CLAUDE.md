# OG Labs website

Retired 8 Dec 2026: OG Labs is no longer a brand. The Cloudflare Worker `oglabs-vercel-proxy` 301s every oglabs.io and www.oglabs.io URL (and orangegrowth.io, via oglabs.io) to https://www.fruitionservices.io/hubspot-consulting. The site below is no longer served; do not build on it. Vercel project `oglabs-content` (content portal and daily cron) is paused. To bring the site back, redeploy the proxy from the git history before this note.

The rest describes the site as it ran before then.

oglabs.io was served by the Next.js app in `nextjs/` (cut over 14 Oct 2026): Cloudflare Worker `oglabs.io` to Vercel project `oglabs-website` (Kelin Studio team, Root Directory `nextjs`, framework Next.js) to `oglabs-website.vercel.app`. Every push to `main` builds and deploys it.

The static Framer mirror at the repo root (`*.html`, `assets/`, `sites/`, `export.sh`, `scripts/`) is retired: `framer-sync.yml` is disabled and nothing at the root is served. It stays only as a rollback target. Content no longer changes in Framer.

Start with [nextjs/README.md](nextjs/README.md).

This repository is public. Do not commit secret values, tokens, `.env*` files or private account ids. Name env vars; do not paste them.

## Working on the site
- Run `npm run typecheck && npm run lint` in `nextjs/` before a change counts as done.
- Pages were built 1:1 against the Framer publish of 14 Oct 2026 (`nextjs/docs/BUILD-BRIEF.md`). Intended differences: the FAQ toggle pill fix, the Company field on `/contact`, and the Education and Retail industry pages with their nav and footer links.
- Blog source one: published HubSpot posts (portal 442278519, `src/lib/hubspot.ts`, ISR 5 min) merged with the Framer-only posts in `src/content/posts/`. Keep the field mapping: title is `name`, author from `blogAuthorId` (never `authorName`), images via the `/hub/<portal>/hubfs/?width=` resize. Env on Vercel: `HUBSPOT_TOKEN`.
- Blog source two: the content portal at `/internal`, rewritten to Vercel project `oglabs-content` (the `oglabs` build of `Kelin-Studio/kelin-content`). Its posts come from `src/lib/pipeline.ts`; a feed failure must never throw. `/internal`, `/api/internal`, `/blog-media` and `/content-assets` belong to it.
- Forms post to HubSpot form 8b0a9d02 (firstname, lastname, email, company (required), phone, website_form_submission). The footer newsletter still posts to the Framer forms endpoint.

## Gotchas
- `nextjs/vercel.json` must keep `"framework": "nextjs"`. Without it the root `vercel.json` (the mirror's `framework: null`, `outputDirectory: "."`) wins and every page 404s; this took oglabs.io down for about 10 minutes on 14 Oct.
- The root `.vercelignore` must not list `nextjs/`, or uploads lose the app's source.
- Do not submit a real form, in tests or by hand: every POST to HubSpot is a real lead and an email to the founder. Intercept with Playwright `page.route()`.
- HTTPS and `orangegrowth.io` redirects live in the Cloudflare Worker `oglabs-vercel-proxy` (Fruition Services Cloudflare account), not in Vercel. Source: `cloudflare/oglabs-vercel-proxy/worker.js`, deployed by hand, not by CI. `www.oglabs.io` is served too; canonicals point at `https://oglabs.io`.
- The Worker must not rewrite HTML bodies. Until 18 Oct 2026 it string-replaced `www.oglabs.io` in pages, which broke a length-prefixed React Server Components chunk; React refused to hydrate and the site looked blank. Only redirect `Location` headers are canonicalized now.
- `nextjs/qa/*.mjs` loads Playwright from the Fruition website checkout by absolute path.

## Rollback
In Vercel (`oglabs-website`), promote the last static-mirror production deployment, or set Root Directory back to empty with framework "Other" and redeploy `main`.

## Link previews
Beyond the global Open Graph rule: use a JPEG preview image unless it needs transparency (WhatsApp drops large PNGs). Gated pages still get a preview: serve the tags on the gate page with HTTP 200 and let the image load without the password. Keep figures, prices and terms out of a gated page's preview.
