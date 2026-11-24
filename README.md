# OneMint

> India's knowledge platform for personal finance, technology, and health.

**Live:** [www.onemint.com](https://www.onemint.com)

---

## Stack

| Layer | Technology | Details / Rationale |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | React 19, Server Components, `unstable_cache`, standalone output |
| **Language** | TypeScript | Strict type checking with comprehensive domain models |
| **Styling** | Vanilla CSS + Design Tokens | CSS Custom Properties for typography, spacing, and instant dark mode |
| **Database** | Supabase (PostgreSQL) | Row Level Security (RLS), custom RPC functions, atomic operations |
| **Auth** | Custom HMAC Session Cookie | Timing-safe HMAC-SHA256 tokens; zero external auth libraries |
| **Email Delivery** | Brevo (Sendinblue) API v3 | 25-subscriber batching, automated retries, one-click List-Unsubscribe |
| **Image Storage** | Cloudflare R2 | S3-compatible, zero egress fees, magic-byte image validation |
| **Image CDN** | Cloudinary Loader | Intercepts `<Image>` calls to offload format optimization (AVIF/WebP) |
| **Analytics** | Cookieless First-Party + GA4 | Daily-rotating HMAC visitor hashing (no PII) + GA4 Data API via WebCrypto |
| **Search Engine** | Typesense + Supabase + Fuse.js | Multi-tier: Typesense fast search → Supabase `ilike` fallback → Fuse.js static |
| **Push Notifications**| Web Push (VAPID) | Background service worker with domain-validated subscription endpoints |
| **Hosting** | Hostinger VPS / Web App | Node.js standalone server with zero-Vercel limits |
| **CI/CD** | GitHub → Hostinger auto-deploy | Git push triggers automated build and process reload |
| **Fonts** | Self-hosted WOFF2 | Playfair Display, Lora, Source Serif 4, DM Sans, JetBrains Mono |

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Run Test Suite

The project includes an automated test suite verifying mathematical models, cryptography, schema builders, and zero-regression guardrails:

```bash
npm test
```

42 tests across 7 suites:
1. Financial Formulas & Calculator Engines (SIP, Lumpsum, SWP, Gratuity, EPF, Income Tax FY 2025-26, Home Loan EMI)
2. Cryptography, Auth & Security Handlers (HMAC sessions, Unsubscribe tokens, PostgREST sanitization)
3. Technical SEO, JSON-LD & Sitemap (Organization, Article, Breadcrumbs, Sitemap, Robots)
4. Static Assets, Favicons & Manifest Integrity
5. Architecture & Zero-Regression Guardrails (CLS prevention, AdSlot min-heights, RSC contracts, bounds clamping)
6. Consent Mode v2, Bounds Stripping & PII Protection (DPDP/GDPR signals, decimal commas, email masking)
7. Cookieless Analytics Tracker (`/api/track`, daily rotation, DNT/GPC honors)

---

### Required Environment Variables

Copy `.env.local.example` to `.env.local` and configure the values:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Admin Authentication
ADMIN_PASSWORD_HASH=            # bcrypt hash of admin password ($2b$12$...)
ADMIN_SESSION_SECRET=           # 32+ character random string for HMAC session cookies
UNSUBSCRIBE_SECRET=             # 32+ character secret for signing newsletter unsubscribe tokens

# Cron & Sync Secrets
CRON_SECRET=                    # Shared secret for cron job requests (Authorization: Bearer <secret>)
SYNC_SECRET=                    # Shared secret for sync API requests

# Brevo (Newsletter & Transactional Email)
BREVO_API_KEY=your-brevo-api-key
BREVO_SENDER_NAME=OneMint
BREVO_SENDER_EMAIL=contact@onemint.in
BREVO_LIST_ID=                  # Optional Brevo list ID for subscriber sync

# Web Push Notifications (VAPID)
NEXT_PUBLIC_VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_SUBJECT=mailto:contact@onemint.in

# Google Analytics 4 (Data API Service Account)
GA4_PROPERTY_ID=                # e.g. 537336599
GA4_SERVICE_ACCOUNT_KEY=        # Base64-encoded Google Service Account JSON key (RS256 JWT auth)
NEXT_PUBLIC_GA4_MEASUREMENT_ID= # e.g. G-64VNWTB5ME

# AI Editorial Generation
NVIDIA_API_KEY=                 # NVIDIA NIM API key (meta/llama-4-maverick-17b-128e-instruct)

# Cloudflare R2 (Media Storage)
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_ENDPOINT=                    # e.g. https://<account_id>.r2.cloudflarestorage.com
R2_BUCKET_NAME=
NEXT_PUBLIC_R2_PUBLIC_URL=      # e.g. https://media.onemint.com

# Cloudinary (Image CDN)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=

# Typesense Search
NEXT_PUBLIC_TYPESENSE_HOST=
NEXT_PUBLIC_TYPESENSE_SEARCH_API_KEY=
TYPESENSE_ADMIN_API_KEY=

# Cookieless Analytics Engine
ANALYTICS_SALT_SECRET=          # 32+ character secret for daily-rotating visitor HMAC hashing

# Advertising & Monetization
NEXT_PUBLIC_ADSENSE_PUB_ID=     # e.g. ca-pub-9948709371742259
NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR=
NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE=
NEXT_PUBLIC_ADSENSE_SLOT_MULTIPLEX=

# Site URL
NEXT_PUBLIC_SITE_URL=https://www.onemint.com
```

> **Hostinger hPanel Note:** Hostinger's environment variable editor inserts a literal `\` before every `$` in stored secrets (e.g. bcrypt hashes `$2b$12$...` become `\$2b\$12$...`). All server-side secrets are sanitized via `getCleanEnv()` in `src/lib/env.ts` which automatically strips this escaping.

---

## Project Structure

```
src/
├── app/                        # Next.js App Router
│   ├── (public)/               # Public pages (Home, About, Editorial Policy, Contact, etc.)
│   ├── admin/                  # Protected Admin Panel (Articles, Authors, Newsletter, Analytics, Trash)
│   ├── api/
│   │   ├── admin/              # Admin CRUD, upload, auth, AI generation, and dashboard APIs
│   │   ├── cron/               # Scheduled newsletter runner (`/api/cron/newsletter`)
│   │   ├── push/               # Web push subscription and dispatch endpoints
│   │   ├── comments/           # UGC comments and emoji reaction handlers
│   │   ├── track/              # First-party cookieless analytics tracker
│   │   └── search/             # Multi-tier search API
│   ├── articles/[slug]/        # Editorial article reader, TOC, JSON-LD, and disclosures
│   ├── tools/                  # 28 financial, tax, and health calculators
│   ├── topics/[slug]/          # Category hubs (with thin-content protection)
│   ├── tag/[slug]/             # Tag archives (with dynamic noindex guardrails)
│   ├── author/[slug]/          # E-E-A-T verified author profiles
│   ├── series/[slug]/          # Curated multi-part editorial series
│   ├── glossary/               # Comprehensive Indian personal finance dictionary
│   ├── feed.xml/               # RSS 2.0 Feed endpoint
│   ├── news-sitemap.xml/       # Google News compliant XML sitemap
│   └── sitemap.ts              # Dynamic XML sitemap generator
├── components/                 # Reusable UI components
│   ├── ArticleComments.tsx     # Comment thread, honeypot, and anti-link spam engine
│   ├── AdSlot.tsx              # CLS-free Google AdSense integration with min-height reservations
│   ├── SliderInput.tsx         # Accessible dual slider + numeric input with clamp notices
│   ├── PageViewTracker.tsx     # Cookieless beacon tracker
│   ├── CookieBanner.tsx        # Consent Mode v2 interface (DPDP & GDPR compliant)
│   └── ...
├── data/                       # Static definitions (categories, series, glossary fallback)
├── lib/                        # Core utilities & engines
│   ├── env.ts                  # Clean environment variable parser
│   ├── supabase.ts             # Public vs Admin client boundaries
│   ├── rate-limit.ts           # IP-spoofing protected rate limiter
│   ├── consent.ts              # Consent Mode v2 logic & inline script generator
│   ├── calculator-bounds.ts    # Unified bounds and accessible clamp validation
│   ├── ga4.ts                  # WebCrypto RS256 GA4 Data API integration
│   ├── jsonld.ts               # Schema.org structured data generators
│   ├── newsletter-engine.ts    # Newsletter generation, concurrency sentinel, and Brevo delivery
│   └── chunk-recovery.ts       # Self-healing chunk 404 reload script
└── proxy.ts                    # Edge router: legacy WordPress redirects & admin HMAC auth
```

---

## Build & Deploy Lifecycle

Hostinger automatically deploys on every push to `main` via GitHub integration.

### Build Pipeline

```bash
npm run prebuild   # Generates deployment ID & public/redirect-map.json from published slugs
npm run build      # next build --webpack (constrained to 4 CPU workers for VPS stability)
npm run postbuild  # Mirrors legacy CSS bundle hashes and copies assets into .next/standalone/
```

### Server Execution

Hostinger's process manager runs the standalone server:
```bash
node .next/standalone/server.js
```

> **Standalone Output:** The repository is configured with `output: 'standalone'` in `next.config.mjs`. All required dependencies and static assets are copied to `.next/standalone/` during `postbuild`.

---

## Architectural Highlights

### 1. Edge Proxy & Legacy WordPress Redirect Engine (`src/proxy.ts`)
The legacy WordPress blog (`onemint.in`) generated thousands of dated URLs (e.g., `/2009/07/24/slug`, `/category/slug`). `src/proxy.ts`:
- Intercepts legacy URL patterns at the edge.
- Verifies the slug against `public/redirect-map.json`.
- Issues permanent 301 redirects to `/articles/[slug]`, mapped topic pages, or `/` without landing in 404 chains.
- Enforces canonical HTTPS `www.onemint.com` routing for all `.vercel.app`, `onemint.in`, and non-www requests.

### 2. Cookieless First-Party Analytics (`/api/track`)
- Completely eliminates third-party cookie reliance for core metrics.
- Uses daily-rotating HMAC-SHA256 hashes (`IP + UA + UTC_DATE + ANALYTICS_SALT_SECRET`) to estimate daily unique visitors without storing raw IPs or User-Agents.
- Discards bot traffic and respects `DNT: 1` and `Sec-GPC: 1` privacy signals.
- Increments daily aggregated metrics via PostgreSQL RPC (`upsert_analytics_daily`).

### 3. SEO & AdSense Quality Hardening
- **Thin-Content Prevention:**
  - Tag pages with `< 3` articles emit `robots: { index: false, follow: true }`.
  - Categories with `< 5` articles redirect to `/topics`.
  - Empty series and author profiles with 0 articles output `noindex, nofollow`.
- **Anti-Spam UGC Protection:** Comment submissions containing HTML, Markdown links, or raw URLs are rejected with HTTP 400. Submissions filling invisible honeypot inputs are silently dropped without persistence.
- **Zero CLS Ad Units (`AdSlot.tsx`):** Reserves container min-heights (250px–280px) before AdSense scripts load, ensuring zero Cumulative Layout Shift.

### 4. Financial & Health Calculator Suite (28 Tools)
Located at `/tools/*`. Calculators share unified validation via `computeClampNotice()` in `src/lib/calculator-bounds.ts`:
- Strips currency symbols (`₹`, `$`), percent signs (`%`), and thousand separators.
- Handles European decimal commas (`7,5` → `7.5`).
- Communicates boundary adjustments via accessible `role="status"` notifications.
- Models latest statutory provisions including **Income Tax FY 2025-26** (Budget 2025: ₹75,000 standard deduction, Section 87A nil-tax rebate up to ₹12 Lakhs, and marginal relief calculations).

### 5. Automated Newsletter Engine (`src/lib/newsletter-engine.ts`)
Three distinct series sent via external cron (`/api/cron/newsletter?series=<series>`):
- **Monday Money Brief (`monday`):** Markets, investment trends, and tax updates.
- **Mint Deep Dive (`wednesday`):** Rotating category spotlight based on ISO week number.
- **The Sunday Read (`sunday`):** Top 5 most-read articles across all categories.

**Pipeline:**
1. Fetches top 7-day article slugs from Google Analytics 4 Data API.
2. Generates an issue intro via NVIDIA NIM (Llama 4).
3. Acquires an exclusive database sentinel lock (`newsletter_log_series_week_idx`) to prevent double-sends.
4. Delivers personalized emails via Brevo with signed HMAC unsubscribe tokens and `List-Unsubscribe` headers.
5. Surfaces partial deliveries via HTTP 207 Multi-Status with PII-masked email reporting.

---

## License

Private and proprietary. Copyright © OneMint. All rights reserved.
