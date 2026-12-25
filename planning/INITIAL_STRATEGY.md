# Initial Strategy

Date: 2026-12-25 · Status: **proposal, nothing final** · Decision maker: Efe (founder) · Reviewer: GPT-6

Labels: **[Fact]** checked against a linked source · **[Founder]** founder input · **[Assumption]** my judgement, untested.

## 1. Where I disagree with the brief
1. **"Any industry, all services" is not a position.** A solo founder with no client references cannot credibly sell nine services to everyone. Stay industry-independent in the *brand*, but run *outbound sales* on one or two segments at a time.
2. **Medium and large businesses are not a 2027 market.** They expect references, procurement paperwork, SLAs and a team. Revisit after 10+ real references.
3. **SaaS should come from repeated client pain**, not from a plan. Build nothing until the same manual problem has been solved for at least 5 paying clients.
4. **Three languages at launch triples copy upkeep.** Ship HU and EN first, TR last (founder already agreed to this order).

## 2. Positioning [Assumption]
"Websites, local visibility and simple automation for growing businesses, run as a monthly service."

Differentiators we can actually deliver:
- One accountable person who speaks English and Turkish; Hungarian copy reviewed by a native speaker (must be arranged).
- Published packages and prices, written scope, approval before anything goes live.
- Client owns domain, accounts and content.
- A monthly plain-language report of what was done and what changed.

Do **not** claim: experience, team size, results, client names or rankings we do not have.

## 3. Target customer strategy
| Stage | Who | Offer | Entry condition |
|---|---|---|---|
| 1 (now) | Budapest owner-run businesses with a weak or missing site: cafés, restaurants, salons, barbers | Website + Google profile + care | none |
| 1b | Turkish- and English-speaking business owners in Budapest | same | none; likely the warmest channel [Assumption] |
| 2 | Service firms with leads to manage: clinics, trades, car dealers, agencies | + automation, CRM workflow | 5 references |
| 3 | Medium businesses, other EU markets | retainers, integrations | 10+ references, helpers, contracts |

Qualify on need and ability to pay, not industry.

## 4. Competitor landscape [Fact: published price pages, read 2026-12-25]
| Provider | Published offer |
|---|---|
| [netseged.hu](https://netseged.hu/weboldal-keszites.html) | One-off sites from 65,000 Ft; monthly plans from 7,900 Ft |
| [pilotwell.hu](https://pilotwell.hu/havidijas-weboldal) | 149,000 Ft one-page build; monthly from 14,900 Ft |
| [megjelensz.hu](https://megjelensz.hu/arak/) | 149,000 Ft site + 9,900 Ft/month care; ads bundles from 49,900 Ft/month (net of VAT) |
| [kozossegi-media.hu](https://kozossegi-media.hu/mennyibe-kerul-a-social-media-kezeles/) | Own estimate: basic social media 80,000–150,000 Ft/month |

This is four pages, not a market study. Conclusion: a cheap website is a commodity here. We cannot win on price; we need a niche message, visible quality and recurring services. A manual review of 20 local competitors is still to be done.

## 5. Brand directions
None is chosen. The founder ticked "Localift" in an earlier working document; please confirm whether that was a decision.
No trademark, domain or social-handle check has been done. A web search is not clearance.

| | A. Porfir | B. Orvane | C. Localift |
|---|---|---|---|
| Idea | Porphyry: the purple-red imperial stone; durable, premium | Coined word, neutral technology group | "Lift" local businesses |
| Feel | Timeless, editorial, premium | Precise, software-like | Energetic, performance |
| Primary | Burgundy `#5A1A32` | Deep violet `#3B2470` | Navy `#14213D` |
| Accent | Purple `#6B4FA0` | Lilac `#B7A6E8` | Burgundy `#8C1C3F` |
| Neutrals | Stone `#F4F1EE`, ink `#1B171A` | Off-white `#F7F7FA`, graphite `#17161C` | White, ink `#111318` |
| Type | Fraunces + Inter | Space Grotesk + Inter | Manrope |
| Logo idea | Faceted square | Open orbit "O" | Upward notch in the "L" |
| Scales to SaaS/group | Good | Best | Weak ("local" limits it) |
| Risk | Meaning needs explaining | Empty until built up; similar names exist (e.g. Orvian Group) | Sounds like a lead-gen tool; implies results |

**Recommendation:** A. It uses the founder's colours, the word is close in Hungarian (porfír), Turkish (porfir) and English (porphyry), and it does not tie us to local marketing. Test it with 10 people before deciding. Test contrast and the glyphs ő ű ğ ş İ before approving fonts.

## 6. Sitemap (per language)
```text
/            language choice (no forced redirect)
/{lang}/
├── services/            websites · local visibility (Google profile, SEO) ·
│                        social & content · branding · automation & CRM
├── packages/            published prices
├── work/                concept work, clearly labelled as concepts
├── process/             how we work, approval, ownership
├── about/
├── contact/             free mini-audit request
└── legal/               imprint, privacy, terms
Later: industries/, insights/ (blog), case-studies/, products/
```

## 7. Homepage wireframe (mobile first)
```text
[logo]                          [HU EN] [menu]
Outcome headline + one-line subline
[ Request a free mini-audit ]   See packages
--- Visual: concept site on a phone (labelled) ---
--- 3 problems: not found / outdated / manual admin ---
--- 3 packages with "from" prices ---
--- How it works: audit > proposal > your approval > launch > monthly care ---
--- Who is behind it (honest, short) ---
--- FAQ ---
--- Form: business, website/social link, email, consent ---
[imprint · privacy]
```
No testimonials, client logos or statistics until they are real.

## 8. Multilingual strategy
- Separate URLs (`/hu/`, `/en/`, `/tr/`), `hreflang` and canonical tags, translated slugs and metadata.
- UI strings and page content stored per locale; a build check fails on missing keys.
- AI drafts, a human approves. Hungarian needs native review before publishing.
- Do not auto-redirect by IP or browser language; offer a switcher.
- German/French later only with demand and a reviewer. Arabic needs right-to-left layout: use CSS logical properties from day one.
- Legal pages are written per language and checked by a professional, not machine-translated.
