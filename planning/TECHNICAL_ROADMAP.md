# Technical Roadmap

Date: 2026-12-25 · Status: proposal · No code written.

## 1. Principles
Static first. No database, login or CMS until a paying need exists. Everything in Git. Nothing goes live without approval.

## 2. Stack
| Layer | Choice | Why | Rejected for now |
|---|---|---|---|
| Framework | Astro + TypeScript (npm latest on 2026-12-25: 7.5.3) | Little client JavaScript, content-first, built-in i18n routing | Next.js: more than a marketing site needs |
| Styling | Tailwind CSS 4 with design tokens | Rebrand and client themes by changing tokens | UI kits that look generic |
| Content | Markdown/JSON in Git, typed collections | Free, versioned, AI-friendly | CMS at launch |
| Forms | Cloudflare Worker + Turnstile + transactional email | Small surface, spam protection | Own server |
| Hosting | Cloudflare Workers static assets | [Static requests are free and unlimited](https://flaviocopes.com/hosting-free-tiers/); code requests 100k/day on free | Vercel Hobby: non-commercial use only |
| Analytics | Cloudflare Web Analytics + Search Console | Cookie-light start | Ad pixels before a consent solution |
| CI | GitHub, preview deploys, type check, link check, Lighthouse | Catch problems before approval | |

## 3. Architecture
```text
Visitor -> Cloudflare CDN -> static HTML (per locale)
                 contact form -> Worker (validate, Turnstile, rate limit)
                                   -> email to founder
                                   -> later: CRM
Git push -> CI checks -> preview URL -> founder approval -> production
```
**Frontend:** semantic HTML, islands only where interaction is needed, WCAG 2.2 AA target, budgets: LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
**Backend:** one form endpoint. Add a database (Cloudflare D1 or Supabase) only when we store client or product data.

## 4. Repository layout (proposed)
```text
apps/site/          agency website
templates/client/   reusable client starter (added after 2 client builds)
planning/
```
Client sites get their own private repositories.

## 5. CMS
None at launch. When a client must edit content: evaluate a Git-based editor (e.g. Decap) or a hosted headless CMS (e.g. Sanity) on price, Hungarian usability and export. For a client who needs heavy self-editing or e-commerce, an established platform (WordPress, Shopify) may be the right answer.

## 6. AI integrations
| Use | When | Guardrail |
|---|---|---|
| Drafting copy, translations, post ideas | now | human approval; no invented facts, prices, reviews |
| Coding assistance | now | review diffs; CI checks |
| Prospect research and mini-audit drafts | month 1 | public business data only; manual check |
| Client automations (inquiry routing, FAQ drafts, review-reply drafts) | after 3 clients | human in the loop; data processing agreement; disclose AI chat |
| Own SaaS features | later | per-tenant isolation, cost caps |

Use a buy-first approach for CRM and workflows (free CRM tiers; Make, Zapier or n8n). Check each tool's current terms and price before quoting it.

## 7. Security and scalability
- 2FA and a password manager on every account; least-privilege client access, removed at offboarding.
- No secrets or personal data in Git; secrets in the host's secret store; dependency updates monthly.
- Security headers, rate limiting, input validation on the form.
- GDPR: collect the minimum, retention period for leads, processing agreements with clients and vendors. Turkish data (KVKK) to be checked before serving Turkey.
- Back up client content outside the vendor.
- Static hosting scales without work; the real bottleneck is founder hours. Fix with checklists and templates first.

## 8. Phases
| Phase | Target | Output | Exit criterion |
|---|---|---|---|
| 0 Decide | to 31 Dec | brand, packages, legal checks | founder sign-off |
| 1 Site | Jan 2027 | HU+EN site, form, 2 concept demos | approved and live |
| 2 Deliver | Feb–Mar | client starter, checklists, monthly report | first 2 paying clients |
| 3 Systemise | Apr–Jun | TR pages, CRM, first automations, freelancer handoff | repeatable delivery under 20 h per site |
| 4 Expand | H2 2027 | second language market test | stable recurring revenue |
| 5 Product | 2028+ | SaaS discovery then MVP | same problem in 5+ paying clients |
