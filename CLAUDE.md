# CLAUDE.md — Estuary Escapes Site

## What this project is

Static website for Estuary Escapes guided fishing charters (Darwin, NT). Owner: Brian Hutchinson. Contact: sales@estuaryescapes.com.au.

Built by Tom Allen as part of a web project using the playbook convention (React prototype → Astro + CMS build).

## Stack

- **Astro 4** — static site generation
- **Netlify** — hosting and form handling
- **Decap CMS** — git-backed CMS at `/admin`, requires Netlify Identity + Git Gateway
- **No framework** — plain CSS (design tokens in `global.css`), no Tailwind, no React
- **Node** — `compress-images.mjs` uses `sharp` for WebP batch conversion

## Key constraints

- **Packages are locked to three** — `create: false` in the CMS config prevents Brian from adding extra packages
- **No pricing fabrication** — Billabong and Run-off pricing are placeholders ("Enquire for pricing") until Brian confirms
- **No steering between packages** — no "most popular" or "flagship" labels anywhere on the site
- **Netlify Identity redirect** — the `is:inline` script in `Layout.astro` must stay as-is; it catches invite/recovery tokens and redirects them to `/admin/`. If this is moved to a regular `<script>` it will be deferred and race with the Identity widget.

## Content model

All content lives in `src/content/`. The CMS config at `public/admin/config.yml` defines every editable field.

| File | What it controls |
|---|---|
| `settings/site.json` | Phone, email, address, social URLs |
| `pages/home.md` | Hero heading/photo, SEO, guide blurb |
| `pages/about.md` | Brian's story, photo, qualifications |
| `pages/boat.md` | Vessel name/photo, all specs (hull/navigation/propulsion/comfort) |
| `pages/terms.md` | T&Cs |
| `packages/harbour.md` | Harbour Escape package |
| `packages/billabong.md` | Billabong Escape package |
| `packages/run-off.md` | Run-off Escape package |
| `gallery/*.md` | Gallery photos and captions |
| `species/*.md` | Fish species cards |

## Things Brian needs to fill in

- Hero background photo (home page)
- His own photo (About page)  
- Boat photo (About page)
- Billabong Escape pricing and season dates
- Run-off Escape pricing
- All package photos
- Gallery photos
- Instagram and Facebook URLs
- Any T&Cs

## Design tokens

All in `src/styles/global.css`. Colours: `--cream`, `--sky`, `--water`, `--water-light`, `--water-deep`, `--green`, `--charcoal`, `--slate`, `--silver`, `--mist`, `--sand`. Fonts: Lora (serif) + DM Sans (sans, 300 weight default).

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

3. **Don't try to run `npm run build` from this sandbox** — the `node_modules` in the mounted folder are installed for macOS (Tom's machine) and will fail on Linux with a rollup native module error. This is expected and harmless. Build verification should happen on Tom's machine.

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
