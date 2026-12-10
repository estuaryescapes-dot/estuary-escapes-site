# Estuary Escapes — Website

Astro 4 + Decap CMS site for Estuary Escapes guided fishing charters, Darwin NT.

**Live site:** https://estuaryescapes.com.au  
**CMS admin:** https://estuaryescapes.com.au/admin  
**Stack:** Astro 4 · Netlify hosting · Decap CMS · Netlify Identity + Git Gateway

---

## Developer Setup

> **⚠️ Important:** Never run `npm audit fix --force`. It ignores semver and will silently upgrade Astro to a breaking major version. The package versions in `package.json` are pinned exactly for this reason. If you see audit warnings, review them individually — most are in dev dependencies and don't affect the built site.

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:4321)
npm run dev

# Build for production
npm run build

# Compress images to WebP (run after adding new photos to public/images/)
npm run compress
```

---

## Deployment (First Time)

### 1. Push to GitHub

Create a private GitHub repository and push this project:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/estuary-escapes-site.git
git push -u origin main
```

### 2. Deploy to Netlify

1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**
2. Connect to GitHub and select the `estuary-escapes-site` repository
3. Build settings will be detected automatically from `netlify.toml` — but if not:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**
5. Once deployed, go to **Site settings → Domain management** and add the custom domain `estuaryescapes.com.au`

### 3. Enable Netlify Identity

In the Netlify dashboard for this site:

1. Go to **Site settings → Identity**
2. Click **Enable Identity**
3. Under **Registration**, select **Invite only** (important — prevents anyone registering)
4. Under **External providers**, you can optionally add Google login
5. Under **Git Gateway**, click **Enable Git Gateway** — this allows the CMS to commit changes to GitHub on Brian's behalf without a GitHub account

### 4. Invite Brian as CMS user

1. Go to **Identity** tab in the Netlify dashboard
2. Click **Invite users**
3. Enter Brian's email address
4. Brian will receive an email invitation — clicking the link takes him to set a password and then logs him into the CMS at `/admin`

> **Note:** The site is configured to catch Netlify Identity invite/recovery/confirmation links and redirect them correctly to the CMS admin. This is handled in `src/layouts/Layout.astro`.

### 5. Point the domain at Netlify (keep DNS at HostPapa)

**Do NOT switch nameservers to Netlify DNS.** Brian's email is hosted email (MX `mx.estuaryescapes.com.au.cust.a.hostedemail.com`, SPF `v=spf1 include:_spf.hostedemail.com ~all`). Those records live with the domain's current DNS (nameservers `ns1-wp.servername.online` / `ns2-wp.servername.online`, managed through HostPapa). Switching nameservers would drop them and break his email.

Instead, in the DNS zone that contains that MX record (not an empty cPanel zone), turn off any domain forwarding and change only:

| Type | Host | Value |
|---|---|---|
| A | `@` (estuaryescapes.com.au) | Netlify's load balancer IP shown in Domain management (was `75.2.60.5`) |
| CNAME | `www` | `estuary-escapes-com.netlify.app` |

Delete any `AAAA` record on `@`. Leave every other record (MX, SPF TXT, any `mail`/`webmail`/`_dmarc`/`_domainkey` records, etc.) untouched.

---

## CMS Usage (for Brian)

Brian accesses the CMS at: **https://estuaryescapes.com.au/admin**

### What can be edited

| Section | What you can change |
|---|---|
| **Site Settings** | Phone, email, address, Instagram & Facebook links |
| **Home Page** | Hero heading, hero photo, SEO title & description |
| **About Page** | Brian's story, photo, qualifications, seasons text |
| **The Boat** | Vessel name, photo, all specs (navigation, propulsion, comfort) |
| **Terms & Conditions** | Full T&Cs text |
| **Escape Packages** | Pricing, descriptions, inclusions, photos — for all three packages |
| **Gallery** | Add/remove/reorder photos with captions |
| **Fish Species** | Add species, descriptions, photos |

### How changes get published

When Brian saves and publishes content in the CMS:
1. Decap CMS commits the change to the GitHub repository via Git Gateway
2. Netlify detects the new commit and automatically rebuilds and redeploys the site
3. Changes are live within 60–90 seconds

---

## Project Structure

```
estuary-escapes-site/
├── public/
│   ├── admin/
│   │   ├── index.html          # Decap CMS entry point
│   │   └── config.yml          # CMS content model (all editable fields)
│   ├── images/
│   │   └── uploads/            # CMS-uploaded images land here
│   └── robots.txt
├── src/
│   ├── content/
│   │   ├── settings/
│   │   │   └── site.json       # Contact details, social links
│   │   ├── pages/
│   │   │   ├── home.md         # Home page hero & SEO
│   │   │   ├── about.md        # About page — Brian's story
│   │   │   ├── boat.md         # Boat specs
│   │   │   └── terms.md        # T&Cs
│   │   ├── packages/
│   │   │   ├── harbour.md
│   │   │   ├── billabong.md
│   │   │   └── run-off.md
│   │   ├── gallery/            # One .md file per photo
│   │   └── species/
│   │       ├── barramundi.md
│   │       └── jewfish.md
│   ├── layouts/
│   │   └── Layout.astro        # Base layout — head, nav, footer, identity redirect
│   ├── components/
│   │   ├── Nav.astro
│   │   └── Footer.astro
│   ├── pages/
│   │   ├── index.astro         # Home
│   │   ├── packages.astro
│   │   ├── gallery.astro
│   │   ├── about.astro
│   │   ├── contact.astro       # Enquiry form (Netlify Forms)
│   │   └── terms.astro
│   └── styles/
│       └── global.css          # Design tokens + all component styles
├── compress-images.mjs          # Batch WebP conversion script
├── astro.config.mjs
└── package.json
```

---

## Adding Images

1. Add source images (jpg/png) to `public/images/`
2. Run `npm run compress` to convert them to WebP
3. Reference the `.webp` file in content or templates

Images uploaded through the CMS go to `public/images/uploads/` — no conversion needed as Decap CMS handles uploads directly.

---

## Enquiry Form

The contact form uses **Netlify Forms** — no third-party service required. Submissions appear in the Netlify dashboard under **Forms**. Netlify can also email submissions to a specified address.

To set up email notifications:
1. Go to **Site settings → Forms → Form notifications**
2. Add an email notification for the `enquiry` form
3. Enter Brian's email address

---

## Design System

All design tokens are in `src/styles/global.css`:

| Token | Value | Usage |
|---|---|---|
| `--cream` | `#f6f2eb` | Page background |
| `--sky` | `#e4f1f6` | Section backgrounds |
| `--water` | `#5ba8be` | Primary brand colour |
| `--water-deep` | `#38849c` | Darker water for hover states |
| `--green` | `#5c9168` | CTA buttons |
| `--charcoal` | `#2c3838` | Headings, footer background |
| `--slate` | `#506060` | Body text |
| `--silver` | `#8aaab2` | Labels, secondary text |
| `--serif` | Lora | Headings (h1, h2, h3) |
| `--sans` | DM Sans | Body, UI |
