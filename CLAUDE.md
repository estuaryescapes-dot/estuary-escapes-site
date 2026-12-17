# CLAUDE.md — Estuary Escapes Site

## What this project is

Static website for Estuary Escapes guided fishing charters (Darwin, NT). Owner: Brian Hutchinson. Contact: sales@estuaryescapes.com.au.

Built by Tom Allen as part of a web project using the playbook convention (React prototype → Astro + CMS build).

**December 2026 rebuild:** the site was rebuilt from Brian's own Sintra.ai site (exported Next.js static files). Design (dark teal theme, Playfair Display + Open Sans), trip structure and copy all follow the Sintra version. Ownership is being handed to Brian: the GitHub repo moves to Brian's own GitHub account and the site is redeployed from Brian's own Netlify account (signed up with his GitHub). Brian edits content through the CMS; any developer working on code needs Brian to add them as a GitHub collaborator.

## Stack

- **Astro 4** — static site generation
- **Netlify** — hosting and form handling
- **Decap CMS** — git-backed CMS at `/admin`, requires Netlify Identity + Git Gateway
- **No framework** — plain CSS (design tokens in `global.css`), no Tailwind, no React
- **Node** — `compress-images.mjs` uses `sharp` for WebP batch conversion

## Key constraints

- **No pricing fabrication** — every trip shows "Enquire for pricing" until Brian fills in the Pricing field himself
- **Trip badges are Brian's call** — "Most Popular" / "Top Seller in the Runoff" came from his Sintra site. They're an optional `badge` field per trip; a badge also highlights the card. Don't add badges he hasn't chosen.
- **Reviews must be genuine** — the three testimonials and the "★ 5.0" rating claims came from the Sintra site and Tom confirmed they're real. Never invent or embellish reviews (Australian Consumer Law). No review/rating schema markup — Google ignores self-hosted reviews for LocalBusiness and it can look manipulative.
- **Don't overstate where trips go** — locations are shown site-wide, not tied to specific trips (a half-day trip can't reach Shady Camp, 200 km away).
- **Netlify Identity redirect** — the `is:inline` script in `Layout.astro` must stay as-is; it catches invite/recovery tokens and redirects them to `/admin/`. If this is moved to a regular `<script>` it will be deferred and race with the Identity widget. The Identity **widget** script itself loads only on `/admin`; public pages don't need it.
- **Google Tag Manager** — container `GTM-PPL6R6BP` (Brian's Google Ads marketing team) is installed at the top of `<head>` in `Layout.astro`, using Google's current one-part snippet with `is:inline`. Every public page uses that layout; `/admin` doesn't, so the CMS isn't tracked. Conversion points for the marketers: form success page `/thanks`, and `tel:` links (header bar, contact section).
- **"Powered by Netlify" badge** — the floating bottom-right badge is injected by Netlify's edge servers on Free-plan projects created on/after 19 Aug 2026 (see docs.netlify.com/manage/projects/powered-by-netlify-badge). It is not in the code and can't be removed by code changes. Turn it off in Netlify under Project configuration → General → Powered by Netlify badge (may require the Personal/Pro plan).

## Content model

All content lives in `src/content/`. The CMS config at `public/admin/config.yml` defines every editable field. **All pages load content through `src/lib/content.js`** (uses `import.meta.glob`, not `Astro.glob`) — add new collections there.

| File | What it controls |
|---|---|
| `settings/site.json` | Phone, email, "based in", response note, Facebook/Instagram/Threads URLs |
| `pages/home.md` | Hero (location tag, two-line heading, intro, photo, tick points), stats strip, every home-page section heading/intro, home SEO |
| `pages/about.md` | "G'day — I'm Brian" section: story (markdown body), highlights, stats, optional photo |
| `pages/boat.md` | MV Reel Escape: description, optional photo, spec groups (heading + items), Prado transfer block |
| `pages/terms.md` | T&Cs — each `##` heading becomes an "On this page" link |
| `trips/*.md` | Trips → home cards + `/trips/<slug>` pages. `category: fishing` or `crabbing` decides which home section. Fields: tagline, badge, duration, guests, description, includes, pricing, photo, body, what_to_bring, SEO |
| `locations/*.md` | Locations → home cards + `/locations/<slug>` pages (icon emoji, tagline, description, body, photo, SEO) |
| `testimonials/*.md` | Guest reviews (quote, name, from_place) |
| `gallery/*.md` | Photos. `featured: true` = shown on home (max 5, first is the large one); all appear on `/gallery` |
| `videos/*.md` | Short MP4 clips + poster images (files in `public/media/`). Home clips play only while on screen |
| `faq/*.md` | FAQ accordion + FAQPage schema |

Pages: `/` (single long page with anchors #trips #locations #about #boat #contact), `/trips/[slug]`, `/locations/[slug]`, `/gallery`, `/terms`, `/thanks` (form success, noindex), `/404`. Old URLs (`/packages/*`, `/about`, `/contact`) are 301-redirected in `netlify.toml`.

Enquiry form: `src/components/EnquiryForm.astro` (Netlify Forms, name `enquiry`, honeypot). Trip dropdown is generated from the trips collection. "Enquire About This Trip" links go to `/?trip=<slug>#contact`, which pre-selects the trip.

## Things Brian needs to fill in / confirm

- Pricing for each trip (all currently "Enquire for pricing")
- Photos for the two crabbing trips and Bynoe Harbour (none yet), plus an optional boat photo and photo of himself
- Confirm the outboard: Sintra says **Suzuki 250 HP**, his older copy said 175 HP — site uses 250
- Confirm the FAQ answer that **no recreational fishing licence is needed in the NT** (corrected from an older, wrong answer)
- Bynoe Harbour page has no long description yet
- Set Netlify form notifications to send enquiries to his email

## Design tokens

All in `src/styles/global.css`, taken from the Sintra site. Colours: `--bg` #0d1f27, `--bg-alt` #0d1a20, `--bg-darkest` #0a1318, `--primary` #6a92a5 (dusty blue), `--primary-dark` #23404c (nav), `--primary-light` #a5c4d1, `--bush` #253a28 (stats/featured), `--mist` #cad4d8 (body text). Fonts: Playfair Display 700/800 (headings) + Open Sans. Shared classes: `.section`, `.section--alt`, `.section-head`, `.eyebrow`, `.card` / `.card--featured` / `.card--plain`, `.badge`, `.ticks`, `.btn--primary/outline/ghost`, `.page-hero` (set `--hero-img` inline), `.prose`, `.input`. Mobile breakpoint 768px; a fixed Call / Enquire bar shows at the bottom on mobile (body has bottom padding for it).

## Commands

```bash
npm run dev        # local dev server → http://localhost:4321
npm run build      # production build → dist/
npm run compress   # batch WebP conversion of images in public/images/
```

## Deployment

See README.md for full Netlify + Decap CMS setup instructions, including how to enable Netlify Identity, set it to invite-only, enable Git Gateway, and invite Brian as a CMS user.

## Workflow for making changes via Cowork (not Claude Code)

When Tom requests changes through a Cowork session rather than directly in Claude Code/Terminal, use this workflow:

1. **Edit files in the mounted folder directly** — the project folder is mounted at `/sessions/hopeful-brave-gates/mnt/estuary-escapes-site 3/`. Edit files there using the Read/Edit tools. Do not create a zip or work in a scratch copy.

2. **Read before editing** — always Read the target file in the mounted folder before editing it, even if a similar file was read from the scratch copy earlier in the session. The mounted folder may have diverged.

3. **Don't run `npm run build` inside the mounted folder** — its `node_modules` are installed for macOS and fail on Linux (rollup native module error). Instead, verify in a scratch copy: `rsync -a --exclude node_modules --exclude .git --exclude dist --exclude .astro "<mounted folder>/" buildcheck/`, then `npm install` (or reuse a Linux node_modules) and `npm run build` there.

3a. **Don't run git write commands (`git rm`, `git add`, etc.) from the sandbox** — the mount doesn't allow deleting git's lock file, which leaves a stale `.git/index.lock` that blocks Tom's next commit. Delete files with plain `rm` (needs file-delete permission) and leave all git operations to Tom. If a lock is left behind, remove `.git/index.lock`.

4. **After edits, tell Tom to run in Terminal:**
   ```bash
   cd "path/to/estuary-escapes-site 3"
   npm run build    # verify clean build
   git add -A
   git commit -m "descriptive message"
   git push
   ```
   Netlify auto-deploys on push to main.

5. **Never run `npm audit fix --force`** — it will silently upgrade Astro to a breaking major version. Astro 4 is pinned in package.json with exact versions (no `^` caret) for this reason. See README.md for the full warning.
