# EA Agency website

Bilingual (English, Hungarian) static website for EA Agency, Budapest. Business planning lives in `planning/`.

## Stack

Astro 7 (static output), TypeScript, Tailwind CSS 4, self-hosted fonts, and one Cloudflare Pages Function for the contact form.

## Run locally

Requires Node 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:4321 (pages only, no contact function)
npm run check
npm run build
npx wrangler pages dev dist   # pages + contact function + security headers
```

To try email delivery locally, put the three variables below in a `.dev.vars` file (never commit it).

## Structure

| Path | Content |
|---|---|
| `src/data/site.ts` | All page copy, both languages |
| `src/data/legal.ts` | Draft legal texts |
| `src/pages/[lang]/` | One file per page |
| `src/components/`, `src/layouts/` | Shared parts; `ConceptScreen` draws the concept mock-ups |
| `functions/api/contact.ts` | Contact endpoint (Resend) |

Routes: `/` (language choice), `/{en,hu}/` with `services`, `industries`, `work`, `about`, `contact`, `privacy`, `terms`, `imprint`, plus `404`, `robots.txt`, `sitemap.xml`.

## Deployment (Cloudflare Pages) — only after approval

- Build command `npm run build`, output directory `dist`.
- Build variable `SITE_URL` (e.g. `https://your-domain.hu`). Without it there are no canonical, hreflang, Open Graph image or sitemap entries, and every page is `noindex` with `robots.txt` disallowing all.
- Runtime secrets: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (sender on a domain verified in Resend). Until all three exist the form says it cannot deliver and the send button is disabled.

The form has a honeypot, a minimum fill time, an origin check, size limits and a link limit. These stop simple bots only; add a Cloudflare rate-limiting rule or Turnstile before relying on it.

## Before public launch

1. Domain, then `SITE_URL`.
2. Business inbox and Resend sender; send a real test message.
3. Registered business details in the imprint and privacy policy; professional review of all three legal pages.
4. Native Hungarian review of the copy.
5. Check that the concept names (Northline Motorworks, Form & Fade, Luma Skin Studio) do not belong to real businesses.
6. Approve service wording. No prices are published.
