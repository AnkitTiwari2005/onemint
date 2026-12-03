<div align="center">

# 🌿 OneMint

**India's Independent Knowledge Platform for Personal Finance, Technology, and Health**

[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind & Vanilla CSS](https://img.shields.io/badge/Styling-Design%20Tokens-1B6B3A?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables)
[![Supabase](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)](#license)

**Live Production:** [https://www.onemint.com](https://www.onemint.com) &nbsp;|&nbsp; **Canonical Redirection:** `onemint.in` → `www.onemint.com`

</div>

---

## 📖 Table of Contents

- [1. About the Project](#1-about-the-project)
  - [Mission & Philosophy](#mission--philosophy)
  - [Core Content Pillars](#core-content-pillars)
  - [Editorial Standards & E-E-A-T](#editorial-standards--e-e-a-t)
- [2. Platform Features](#2-platform-features)
  - [Editorial Publication & Reading Experience](#editorial-publication--reading-experience)
  - [The 28-Calculator Financial & Health Engine](#the-28-calculator-financial--health-engine)
  - [Financial Glossary & Interactive Learning](#financial-glossary--interactive-learning)
  - [Multi-Tier Full-Text Search](#multi-tier-full-text-search)
  - [Community & UGC Engagement](#community--ugc-engagement)
  - [Progressive Web App & Push Notifications](#progressive-web-app--push-notifications)
- [3. System Architecture & Tech Stack](#3-system-architecture--tech-stack)
  - [Stack Summary](#stack-summary)
  - [Edge Routing & Legacy WordPress Migration](#edge-routing--legacy-wordpress-migration)
  - [Cookieless First-Party Analytics Engine](#cookieless-first-party-analytics-engine)
  - [Automated AI Newsletter Delivery Pipeline](#automated-ai-newsletter-delivery-pipeline)
  - [AdSense Compliance & Zero-CLS Architecture](#adsense-compliance--zero-cls-architecture)
- [4. Repository & Directory Structure](#4-repository--directory-structure)
- [5. Environment Variables & Secrets](#5-environment-variables--secrets)
- [6. Local Development & Test Suite](#6-local-development--test-suite)
- [7. Build & Deployment Lifecycle](#7-build--deployment-lifecycle)
- [8. Team & Credits](#8-team--credits)
- [9. License](#9-license)

---

## 1. About the Project

### Mission & Philosophy

**OneMint** is a modern Indian digital publication and decision-making platform founded to demystify personal finance, macroeconomic infrastructure, modern technology, and preventive health for Indian readers.

Originally established in **2010** as an independent personal finance blog (`onemint.in`), the platform served millions of readers seeking honest, unbiased analysis of Indian mutual funds, provident funds, fixed deposits, and tax regulations. In 2026, OneMint was completely re-architected from the ground up: evolving from a legacy WordPress monolith into a custom, high-performance, full-stack Next.js 16 application engineered for longevity, accessibility, and zero-compromise editorial integrity.

We believe that high-stakes topics—like managing your life savings, planning retirement, evaluating cancer insurance, or choosing career paths in an AI-driven economy—should read like a conversation with a brilliant, honest friend who happens to be a domain expert: **direct, thoroughly researched, devoid of marketing jargon, and free from undisclosed commercial conflicts.**

---

### Core Content Pillars

```
                     ┌──────────────────────────────────────────────┐
                     │            OneMint Knowledge Base            │
                     └──────────────────────┬───────────────────────┘
                                            │
        ┌───────────────────┬───────────────┴───────────────┬───────────────────┐
        ▼                   ▼                               ▼                   ▼
┌──────────────┐    ┌──────────────┐                ┌──────────────┐    ┌──────────────┐
│   Personal   │    │  Technology  │                │   Health &   │    │   Career &   │
│   Finance    │    │     & AI     │                │   Wellness   │    │   Economy    │
└──────┬───────┘    └──────┬───────┘                └──────┬───────┘    └──────┬───────┘
       │                   │                               │                   │
  • Tax FY 2025-26    • LLM Architecture              • Evidence Medicine • CTC Breakdown
  • Index vs Active   • Semiconductor Race            • Preventive Screen • Labor Trends
  • EPF, PPF, NPS     • UPI / Digital Rupee           • Mental Health     • Freelance Rates
  • SEBI Regulations  • Cloud Infrastructure          • Longevity Science • Salary Negotiation
```

1. **Personal Finance & Wealth Creation:** Grounded in mathematical reality. In-depth analysis of Indian equities, debt mutual funds, sovereign gold bonds (SGB), National Pension System (NPS), and insurance.
2. **Technology & Deep Infrastructure:** Cutting past promotional hype to evaluate developer tooling, large language models, artificial intelligence adoption in India, domestic semiconductor manufacturing, and digital public infrastructure (DPI).
3. **Health, Wellness & Psychology:** Evidence-based, medically verified explainers covering metabolic health, preventive diagnostics, sleep science, and consumer wellness fact-checking.
4. **Career, Education & Macro Economy:** Actionable breakdowns of Cost-to-Company (CTC) contracts, remote work ergonomics, university credit banking, and macroeconomic policy shifts.

---

### Editorial Standards & E-E-A-T

OneMint complies with the highest standards of **Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T)**:
- **Identified, Credentialed Authorship:** Articles are attributed to verified professionals holding recognized certifications (e.g., Certified Financial Planner / CFP, CFA Institute candidates, engineers, architects). Author profiles expose verified biographical credentials and social proofs (`sameAs` schema links).
- **Primary-Source Verification:** All statistical claims, tax slab thresholds, and legal rules are verified against primary regulatory documents from the **Reserve Bank of India (RBI)**, **Securities and Exchange Board of India (SEBI)**, **Ministry of Finance (MoF)**, and **Indian Council of Medical Research (ICMR)**.
- **Affiliate & Commercial Transparency:** All external affiliate relationships are explicitly tagged both visually (`(affiliate link)`) and at the protocol level (`rel="sponsored nofollow noopener"`). Editorial conclusions are completely isolated from commercial partnerships.
- **Audited Corrections:** When factual errors occur, transparent correction banners are appended directly to the article header explaining what changed and when.

---

## 2. Platform Features

### Editorial Publication & Reading Experience
- **Fluid Editorial Typography:** Custom typography hierarchy featuring self-hosted *Playfair Display* for titles, *Lora* for editorial headings, *Source Serif 4* for long-form body text, *DM Sans* for functional UI elements, and *JetBrains Mono* for code and data tables.
- **Native Theme Switching:** Zero-FOUC (Flash of Unstyled Content) light and dark mode powered by a synchronous pre-render `<script>` that reads system preferences and stored tokens.
- **Dynamic Reading Progress & Estimator:** Real-time reading progress indicator with adaptive word-count-based reading duration calculation.
- **Automated In-Article Table of Contents:** Headings are parsed server-side and rendered into a sticky, scroll-synchronized TOC navigation sidebar.
- **Interactive Font Size Controls:** Readers can adjust body text scaling across small, medium, and large modes for optimal legibility.
- **Social Sharing & Bookmarking:** Native Web Share API integration with fallback clipboard copying, alongside offline local-storage reading list preservation.

---

### The 28-Calculator Financial & Health Engine

OneMint provides 28 specialized, zero-ad-clutter calculators covering Indian financial math, taxation, loans, and personal health.

| Category | Calculator Tools | Mathematical & Statutory Model |
|---|---|---|
| **Wealth & Investing** | `sip`, `goal-sip`, `lumpsum`, `step-up-sip`, `fd-calculator`, `mf-returns`, `inflation-calculator`, `swp` | Exact monthly compounding algorithms, dynamic inflation adjustment (6% baseline), conservative (8%) / moderate (12%) / aggressive (15%) scenario simulations, and SEBI regulatory disclaimers. |
| **Loans & Housing** | `home-loan`, `car-loan`, `education-loan`, `loan-prepayment`, `rent-vs-buy` | Reducing-balance EMI amortization schedules, principal-vs-interest breakdown, opportunity cost calculations of renting vs property acquisition. |
| **Tax & Retirement** | `income-tax`, `hra-calculator`, `retirement-corpus`, `nps`, `ppf`, `epf`, `gratuity` | **FY 2025-26 Budget Slabs:** Models both Old and New Tax Regimes, Section 87A nil-tax rebate up to ₹12 Lakhs, marginal relief boundaries, ₹75,000 standard deduction, and Payment of Gratuity Act 1972 statutory rules. |
| **Career & Freelancing** | `take-home-salary`, `freelance-rate` | Gross CTC to monthly net in-hand calculation accounting for employee/employer EPF caps, professional tax, and freelance billable hour overheads. |
| **Health & Wellness** | `bmi`, `calories`, `water-intake`, `health-insurance` | WHO and Indian-specific BMI classification thresholds, Mifflin-St Jeor TDEE calorie engines, and recommended health insurance cover sizing. |
| **Comparison & Health** | `compare`, `financial-health` | Multi-product mutual fund/loan comparisons and 360° personal finance health scoring. |

> **Unified Input Clamping (`src/lib/calculator-bounds.ts`):** All calculators utilize `computeClampNotice()`. Inputs strip currency symbols (`₹`, `$`), percent signs (`%`), and thousand commas (`1,00,000`), gracefully parse European decimal commas (`7,5` → `7.5`), clamp to statutory limits on blur, and broadcast accessible announcements via `role="status"`.

---

### Financial Glossary & Interactive Learning
- **60+ Verified Financial Terms:** Covers key concepts like *SIP*, *NAV*, *ELSS*, *PPF*, *EPF*, *NPS*, *CAGR*, *XIRR*, *Nifty 50*, *Sensex*, *LTCG*, *STCG*, and *Section 80C*.
- **Automatic In-Text Glossary Linking (`GlossaryLinker.tsx`):** Article body text is dynamically parsed; recognized financial terms are automatically converted into non-intrusive interactive popovers containing plain-English definitions and examples.

---

### Multi-Tier Full-Text Search
```mermaid
flowchart LR
    A["User Query (Ctrl + K)"] --> B{"Typesense Node"}
    B -->|Hit| C["Instant Typo-Tolerant Results"]
    B -->|Unavailable / 0 Hits| D{"Supabase PostgreSQL"}
    D -->|Match| E["Sanitized ilike Results"]
    D -->|Failure / Offline| F["Client-Side Fuse.js Static Index"]
```
- **Tier 1 (Typesense Cloud):** High-speed, typo-tolerant indexing across article titles, excerpts, tags, categories, and author names.
- **Tier 2 (Supabase SQL Fallback):** Sanitized PostgREST `ilike` querying protecting against SQL filter injection (`src/app/api/search/route.ts`).
- **Tier 3 (Client-Side Fuse.js):** Client-side fuzzy search over static tools, categories, and fallback glossary items.

---

### Community & UGC Engagement
- **Threaded Commenting Engine:** Multi-level parent-child discussion threads with verified author badges.
- **Strict Anti-Spam UGC Protection:** Rejects comments containing `<a href>`, raw URLs (`http://`, `https://`, `www.`), and markdown links with HTTP 400.
- **Silent Honeypot Discard:** Submissions populating invisible bot fields (`website_url`, `honeypot`) return HTTP 200 to trick scrapers while dropping the payload before database insertion.
- **One-Vote-Per-User Emoji Reactions:** Thumb, Heart, Fire, Bulb, and Smile reactions enforced via SHA-256 fingerprinting without requiring account sign-ins.
- **Topic Suggestion Voting:** Community members can pitch and upvote investigative topics for the editorial team to prioritize.

---

### Progressive Web App & Push Notifications
- **Installable PWA:** Full `manifest.json`, SVG and high-resolution icons (48px to 512px), and offline service worker caching (`public/sw.js`).
- **Web Push Notifications (VAPID):** Server-side web-push broadcasts for breaking articles with automatic cleanup of expired endpoints.

---

## 3. System Architecture & Tech Stack

### Stack Summary

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           Client Browser / PWA                          │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ HTTPS
┌────────────────────────────────────▼────────────────────────────────────┐
│                    Hostinger Edge / Nginx Reverse Proxy                 │
│         (Sets x-real-ip, enforces SSL, blocks client IP spoofing)       │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│                   Next.js 16 Standalone Server (Node.js)                │
│                                                                         │
│   ┌─────────────────────────────────────────────────────────────────┐   │
│   │ src/proxy.ts (Edge Routing, HMAC Auth, Legacy WP 301 Engine)   │   │
│   └────────────────────────────────┬────────────────────────────────┘   │
│                                    │                                    │
│   ┌────────────────────────────────┴────────────────────────────────┐   │
│   │ App Router (RSC, ISR 60s/3600s, JSON-LD, Dynamic OpenGraph)    │   │
│   └────────────────────────────────┬────────────────────────────────┘   │
└────────────────────────────────────┼────────────────────────────────────┘
                                     │
      ┌──────────────────────────────┼──────────────────────────────┐
      ▼                              ▼                              ▼
┌──────────────┐              ┌──────────────┐              ┌──────────────┐
│   Supabase   │              │Cloudflare R2 │              │Cloudinary CDN│
│  PostgreSQL  │              │ (Object S3)  │              │ (Auto WebP)  │
└──────────────┘              └──────────────┘              └──────────────┘
```

---

### Edge Routing & Legacy WordPress Migration

OneMint previously accumulated over 15 years of search authority and backlinks across thousands of date-based and category-based WordPress URLs:
- `/2009/07/24/article-slug`
- `/2012/investments/article-slug`
- `/etf/article-slug`
- `/page/N` (WordPress pagination)

**The Redirect Engine (`src/proxy.ts`):**
1. Intercepts incoming requests at the server edge before page evaluation.
2. Evaluates regex matching for dates (`/^\/(\d{4})(?:\/\d{2}(?:\/\d{2})?)?\/([a-z0-9-]+)\/?$/i`) and legacy categories.
3. Cross-references the slug against `public/redirect-map.json` (compiled during `npm run prebuild`).
4. If found: issues an instant **HTTP 301 Permanent Redirect** directly to `/articles/[slug]`.
5. If legacy category matched without exact slug: redirects to the corresponding `/topics/[slug]` hub.
6. Eliminates redirect chains and turns ~3,900 monthly 404 crawl errors into successful index hits.

---

### Cookieless First-Party Analytics Engine

OneMint features a custom, privacy-first analytics tracker that does not rely on third-party cookies or intrusive device fingerprinting (`/api/track`):

- **Zero PII Persistence:** Neither raw IP addresses nor raw User-Agents are ever written to the database.
- **Daily-Rotating Cryptographic Salt:** Unique daily visitors are estimated using:
  $$\text{Visitor Hash} = \text{HMAC-SHA256}(\text{IP} \parallel \text{User-Agent} \parallel \text{UTC-Date}, \text{ANALYTICS\_SALT\_SECRET})$$
  Because the date is baked into the HMAC input and the salt is server-held, cross-day visitor re-identification is mathematically impossible.
- **DNT / Sec-GPC Compliance:** Silently drops incoming hits if the browser sends `DNT: 1` or `Sec-GPC: 1`.
- **Atomic Database Aggregation:** Hits are batched and recorded via PostgreSQL RPC (`upsert_analytics_daily`) into `(date, page, referrer, device)` buckets.

---

### Automated AI Newsletter Delivery Pipeline

Three distinct weekly publications dispatched via external cron triggers (`/api/cron/newsletter?series=<series>`):
1. **The Mint Brief (Monday):** Markets, economic trends, and tax updates.
2. **Mint Deep Dive (Wednesday):** Rotating category spotlight selected deterministically by ISO week number.
3. **The Sunday Read (Sunday):** Top 5 most-read long-form pieces across all topics.

```mermaid
sequenceDiagram
    autonumber
    participant Cron as Hostinger Cron / Scheduler
    participant Route as /api/cron/newsletter
    participant GA4 as Google Analytics 4 API
    participant DB as Supabase PostgreSQL
    participant AI as NVIDIA Llama 4 NIM
    participant Brevo as Brevo SMTP API

    Cron->>Route: GET ?series=monday (Bearer Auth)
    Route->>DB: Check sentinel lock (newsletter_log)
    Route->>GA4: Fetch top 7-day article paths
    Route->>DB: Fetch article content & metadata
    Route->>AI: Generate 2-sentence editorial intro
    Route->>DB: Insert weekly unique sentinel lock
    loop Sequential Batches of 25
        Route->>Brevo: Send personalized HTML with List-Unsubscribe
    end
    Route-->>Cron: HTTP 200 (Success) or HTTP 207 (Multi-Status Partial)
```

- **Concurrency Sentinel:** A unique database index on `newsletter_log(series, week)` guarantees that concurrent or overlapping cron jobs can never double-send newsletters.
- **Automatic Retry Classification:** Distinguishes transient network errors (HTTP 429/5xx) which are automatically retried, from permanent client errors (HTTP 400/422).
- **HTTP 207 Multi-Status:** If partial delivery occurs, the cron endpoint returns HTTP 207 with PII-masked recipient error summaries (`jo***@domain.com`).

---

### AdSense Compliance & Zero-CLS Architecture

OneMint is built to satisfy Google AdSense's strict content and UX guidelines:

1. **Thin-Content Mitigation:**
   - Tag archives with `< 3` articles dynamically return `robots: { index: false, follow: true }`.
   - Categories with `< 5` articles automatically redirect to `/topics`.
   - Empty series hubs or 0-article author profiles return `noindex, nofollow`.
2. **Zero Cumulative Layout Shift (`AdSlot.tsx`):** Ad containers enforce fixed minimum heights (`minHeight: 250px` for display/fluid, `minHeight: 280px` for multiplex) so page content does not jump when AdSense renders.
3. **Automated Link Rel Attribution:** Server-side markdown rendering automatically tags affiliate links with `rel="sponsored nofollow noopener"` and external links with `rel="noopener noreferrer"`.
4. **AdSense NPA Integration:** Under Consent Mode v2, Google AdSense runs with `requestNonPersonalizedAds = 1` until the visitor explicitly accepts advertising storage.

---

## 4. Repository & Directory Structure

```
onemint/
├── .deployment-id                 # Generated commit-timestamp build identifier
├── next.config.mjs                # Next.js standalone config, HSTS, CSP, redirects
├── package.json                   # Dependencies, scripts, and overrides
├── tsconfig.json                  # TypeScript compiler options and path aliases (@/*)
├── vercel.json                    # Historical cron mappings (kept for documentation)
├── public/                        # Static assets (favicons, manifests, icons)
│   ├── fonts/                     # Self-hosted WOFF2 fonts (Playfair, Lora, DM Sans)
│   ├── redirect-map.json          # Prebuilt article slug map for edge proxy redirects
│   ├── manifest.json              # PWA web application manifest
│   └── sw.js                      # Service worker script
├── scripts/                       # Automation, build, and verification scripts
│   ├── generate-redirect-map.ts   # Prebuild: queries Supabase slugs for edge redirection
│   ├── write-deployment-id.js     # Prebuild: writes build commit hash
│   ├── postbuild-copy.js          # Postbuild: copies static assets into standalone server
│   ├── postbuild-css.js           # Postbuild: mirrors legacy CSS bundle hashes
│   ├── check-utf8.js              # Scans codebase for Windows-1252 byte corruption
│   ├── download-fonts.mjs         # Downloads Google Fonts as local WOFF2 binaries
│   └── test-suite.ts              # 42-test comprehensive verification engine
├── src/
│   ├── proxy.ts                   # Edge routing, HMAC session verification & WP redirects
│   ├── app/                       # Next.js App Router
│   │   ├── layout.tsx             # Root layout: font injection, theme script, Consent v2
│   │   ├── page.tsx               # Homepage Server Component (ISR 60s)
│   │   ├── globals.css            # Vanilla CSS design tokens and dark mode overrides
│   │   ├── sitemap.ts             # Dynamic XML sitemap generator
│   │   ├── robots.ts              # Crawler policies (allows Googlebot, Mediapartners)
│   │   ├── feed.xml/route.ts      # Valid RSS 2.0 channel with CDATA escaping
│   │   ├── news-sitemap.xml/      # Google News XML sitemap with 48h window fallback
│   │   ├── articles/[slug]/       # Long-form article page (RSC) + Table of Contents
│   │   ├── tools/                 # 28 financial, tax, and health calculator suites
│   │   ├── topics/[slug]/         # Category hubs with thin-content auto-redirects
│   │   ├── tag/[slug]/            # Tag archives with dynamic indexation guardrails
│   │   ├── author/[slug]/         # Author profiles with E-E-A-T credentials and social schema
│   │   ├── series/[slug]/         # Multi-part article learning series
│   │   ├── glossary/              # Comprehensive Indian personal finance dictionary
│   │   ├── admin/                 # Protected management dashboard
│   │   │   ├── articles/          # Markdown editor, image uploader, AI title generator
│   │   │   ├── authors/           # Author credential and expertise tag management
│   │   │   ├── analytics/         # GA4 real-time & historical traffic dashboard
│   │   │   ├── newsletter/        # Manual newsletter triggers & preview
│   │   │   └── trash/             # 30-day soft-delete recovery system
│   │   └── api/                   # Server API endpoints
│   │       ├── admin/             # Authenticated CMS administration endpoints
│   │       ├── comments/          # Discussion submission, honeypot, and reactions
│   │       ├── cron/newsletter/   # Scheduled email publication dispatcher
│   │       ├── track/             # First-party cookieless analytics beacon
│   │       └── search/            # Multi-tier search API (Typesense + Supabase)
│   ├── components/                # Modular React UI components
│   │   ├── AdSlot.tsx             # Zero-CLS Google AdSense responsive unit
│   │   ├── ArticleComments.tsx    # Threaded discussions with anti-link filters
│   │   ├── SliderInput.tsx        # Accessible numeric slider with boundary notice
│   │   ├── PageViewTracker.tsx    # Beacon-based route change analytics tracker
│   │   ├── ClientLayout.tsx       # Root client orchestrator & navigation progress bar
│   │   └── JsonLd.tsx             # Schema.org structured data script injector
│   ├── data/                      # Fallback metadata (categories, series, glossary)
│   └── lib/                       # Business logic, engines, and utilities
│       ├── env.ts                 # Clean env parser with Hostinger $ de-escaping
│       ├── supabase.ts            # Public vs service-role client singletons
│       ├── rate-limit.ts          # Spoof-resistant IP rate limiter
│       ├── consent.ts             # Consent Mode v2 logic & inline script generator
│       ├── calculator-bounds.ts   # Universal input clamp notices and boundary models
│       ├── ga4.ts                 # Native RS256 WebCrypto Google Analytics 4 client
│       ├── jsonld.ts              # Schema.org structured data builders
│       ├── newsletter-engine.ts   # AI editorial newsletter generation & Brevo dispatcher
│       └── chunk-recovery.ts      # Self-healing chunk 404 cache-busting hard reload
└── supabase/
    └── migrations/                # Database DDL, RLS policies, and RPC functions
        ├── 20260428_full_schema_v2.sql
        ├── 20260702_comments.sql
        ├── 20260828_security_rls_comments.sql
        ├── 20261018_missing_tables.sql
        ├── 20261018_series_and_newsletter_concurrency.sql
        └── 20261023_analytics_daily.sql
```

---

## 5. Environment Variables & Secrets

All secrets are declared in `.env.local` for local execution and injected into Hostinger hPanel for production:

| Variable Name | Environment | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical production URL (`https://www.onemint.com`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project API gateway endpoint |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Public anon key for client-side queries |
| `SUPABASE_SERVICE_ROLE_KEY` | Server | Elevated service key for admin routes and server actions |
| `ADMIN_PASSWORD_HASH` | Server | `bcrypt` hash of the admin master password |
| `ADMIN_SESSION_SECRET` | Server | 32+ char secret for HMAC-SHA256 session tokens |
| `UNSUBSCRIBE_SECRET` | Server | Dedicated 32+ char secret for newsletter unsubscribe tokens |
| `CRON_SECRET` | Server | Shared bearer secret for `/api/cron/newsletter` |
| `SYNC_SECRET` | Server | Shared secret for automated article synchronization |
| `BREVO_API_KEY` | Server | Brevo v3 API key for email delivery |
| `BREVO_SENDER_NAME` | Server | Sender display name (`OneMint`) |
| `BREVO_SENDER_EMAIL` | Server | Sender address (`contact@onemint.in`) |
| `BREVO_LIST_ID` | Server | Target contact list ID for subscriber sync |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Public | Web Push VAPID public key |
| `VAPID_PRIVATE_KEY` | Server | Web Push VAPID private key |
| `VAPID_SUBJECT` | Server | Web Push mailto contact identity |
| `GA4_PROPERTY_ID` | Server | Google Analytics 4 numeric property ID |
| `GA4_SERVICE_ACCOUNT_KEY` | Server | Base64-encoded Google Service Account JSON |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Public | Public Google Tag measurement ID (`G-64VNWTB5ME`) |
| `NVIDIA_API_KEY` | Server | NVIDIA NIM API key for Llama 4 intro generation |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Public | Cloudinary cloud namespace for image transformations |
| `R2_ACCESS_KEY_ID` | Server | Cloudflare R2 S3 access key ID |
| `R2_SECRET_ACCESS_KEY` | Server | Cloudflare R2 S3 secret access key |
| `R2_ENDPOINT` | Server | Cloudflare R2 endpoint URL |
| `R2_BUCKET_NAME` | Server | R2 storage bucket name |
| `NEXT_PUBLIC_R2_PUBLIC_URL` | Public | Public CDN domain for uploaded images |
| `TYPESENSE_ADMIN_API_KEY` | Server | Typesense admin key for index mutations |
| `NEXT_PUBLIC_TYPESENSE_SEARCH_API_KEY`| Public | Read-only Typesense search API key |
| `NEXT_PUBLIC_TYPESENSE_HOST` | Public | Typesense cluster hostname |
| `ANALYTICS_SALT_SECRET` | Server | 32+ char secret for daily-rotating visitor HMAC hashing |
| `NEXT_PUBLIC_ADSENSE_PUB_ID` | Public | Google AdSense publisher ID (`ca-pub-...`, enforced via `src/lib/adsense.ts`) |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_MID` | Public | Ad unit ID for mid-article fluid slot |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_END` | Public | Ad unit ID for end-of-article display slot |
| `NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR` | Public | Ad unit ID for desktop sidebar slot |
| `NEXT_PUBLIC_ADSENSE_SLOT_MULTIPLEX` | Public | Ad unit ID for autorelaxed multiplex grid |
| `NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOLS` | Public | Ad unit ID for display slot below calculators |
| `NEXT_PUBLIC_ADSENSE_SLOT_IN_FEED` | Public | Ad unit ID for homepage in-feed native unit |
| `NEXT_PUBLIC_ADSENSE_IN_FEED_LAYOUT_KEY` | Public | Layout key for homepage in-feed native unit |

---

## 6. Local Development & Test Suite

### Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/AnkitTiwari2005/onemint.git
cd onemint

# 2. Install dependencies
npm install

# 3. Configure local environment
cp .env.local.example .env.local
# Fill in your Supabase, Admin, and Service secrets in .env.local

# 4. Start local development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the site.

---

### Automated Test Suite

OneMint includes a standalone TypeScript test engine (`scripts/test-suite.ts`) validating every core algorithm and security invariant without mock bloat:

```bash
npm test
```

```
======================================================
       ONEMINT COMPREHENSIVE TEST SUITE
======================================================

[Suite 1] Financial Formulas & Calculator Engines
  ✓ SIP Formula: ₹10,000/mo at 12% p.a. for 10 years
  ✓ Lumpsum Compound Interest Formula
  ✓ SWP Drawdown & Zero Clamping
  ✓ Gratuity: 5-year eligibility check and formula
  ✓ EPF: Private Sector EPS ₹1,250 cap on basic ₹50,000
  ✓ Income Tax FY 2025-26: Section 87A Nil-Tax up to ₹12L
  ✓ Income Tax FY 2025-26: Section 87A Marginal Relief Boundary
  ✓ Home Loan EMI Formula: ₹50L at 8.5% for 20 years

[Suite 2] Cryptography, Auth & Security Handlers
  ✓ Unsubscribe Token: valid generation and timing-safe verification
  ✓ Unsubscribe Token: rejects tampered signatures
  ✓ Unsubscribe Token: rejects expired tokens
  ✓ HMAC Session Token Verification Logic (Edge-compatible)
  ✓ PostgREST Sanitization: strips dangerous filter injection chars

[Suite 3] Technical SEO, JSON-LD & Sitemap
  ✓ JSON-LD: buildOrganization matches canonical schema and icon-512
  ✓ JSON-LD: buildArticle links publisher @id and author sameAs
  ✓ JSON-LD: buildBreadcrumbs formats 1-indexed list
  ✓ Sitemap: includes /articles, /editorial-policy, /contact and valid dates
  ✓ Robots: allows crawlers, disallows admin/api, sets sitemaps

[Suite 4] Static Assets, Favicons & Manifest
  ✓ Favicon & square icons exist and have valid non-zero size
  ✓ Manifest.json has valid structure and square icon references

[Suite 5] Architecture & Zero-Regression Guardrails
  ✓ Zero redundant tool layout.tsx files remain
  ✓ Proxy matcher excludes static assets and Next internals
  ✓ AdSlot sets min-height to prevent CLS
  ✓ ArticleBodyClient is a Server Component (no use client directive)
  ✓ Home Loan Calculator: clamp-on-blur rules for rate, tenure & amount
  ✓ SIP Calculator: clamp rules for monthly, rate & years
  ✓ Retirement Corpus: clampAge validator
  ✓ Universal computeClampNotice: handles empty draft, NaN, out-of-bounds, and notices across units
  ✓ HSTS Trial Configuration: safe rollout without preload or includeSubDomains
  ✓ Newsletter Concurrency, Retry Classification & HTTP 207 Partial Delivery
  ✓ RSS Feed Route & Generator: valid XML on empty/populated, and 503 Retry-After on degraded DB
  ✓ Honeypot Bot Protection: active in all subscribe forms

[Suite 6] Consent Mode v2, Bounds Stripping & PII Protection
  ✓ Consent Mode v2: evaluateInitialConsent for new, returning, declined, and storage-blocked visitors
  ✓ Calculator Bounds: computeClampNotice strips currency, percent, and thousand separators
  ✓ SliderInput: integrates computeClampNotice and accessible notice on clamp/reset
  ✓ Newsletter Cron 207: masks recipient emails to prevent PII exposure

[Suite 7] Cookieless Analytics Tracker (/api/track)
  ✓ PageViewTracker: exists, is a client component, uses sendBeacon, skips /admin
  ✓ /api/track route: drops bots, honours DNT/GPC, skips /admin path, never stores IP
  ✓ /api/track: path normaliser strips query strings and rejects /admin
  ✓ /api/track: unique-visitor HMAC changes with date (daily rotation)
  ✓ /api/track: ClientLayout integrates PageViewTracker
  ✓ /api/track: Supabase migration creates analytics_daily table and RPC

======================================================
TOTAL TESTS: 42
PASSED: 42
ALL TESTS PASSED WITH ZERO FAILURES!
======================================================
```

---

## 7. Build & Deployment Lifecycle

The platform is deployed as a standalone Node.js server on Hostinger.

### Production Build Pipeline

```bash
# 1. Prebuild: generate deployment timestamp and extract all active slugs
npm run prebuild

# 2. Build: compile standalone Next.js application
npm run build

# 3. Postbuild: mirror legacy CSS hashes and copy static bundles
npm run postbuild

# 4. Production Start: launch standalone server process
npm start
```

### Self-Healing Chunk Recovery (`src/lib/chunk-recovery.ts`)

In modern single-page applications, redeploying creates new hashed script chunks (e.g. `/_next/static/chunks/123-abc.js`). Users with open tabs or cached HTML can experience broken navigations (`ChunkLoadError: Loading chunk failed`).

OneMint solves this with an inline `<head>` recovery script:
- Catches runtime script `404` errors and unhandled module rejections before React crashes.
- Evaluates a rate-limited window (`MAX_RELOADS_PER_WINDOW = 2` within 60s) via `sessionStorage`.
- Executes an automated cache-busting hard reload to seamlessly refresh the user's tab to the latest deployment.

---

## 8. Team & Credits

OneMint is built and maintained by a dedicated team of engineers, financial analysts, and researchers:

- **Shiv Kukreja** — Founder & Financial Analyst  
  *Certified Financial Planner (CFP) certified by FPSB India, CFA Level II candidate, B.Com (Hons) Delhi University. Oversees personal finance research and regulatory compliance.*
- **Ankit Kumar Tiwari** — Founding Engineer & CTO  
  *Architected and engineered the platform end-to-end: Next.js App Router, Supabase database design, edge proxy routing, cookieless analytics engine, and deployment infrastructure.*
- **Simar Sidhu** — Architect, Writer & Contributing Editor  
  *Leads investigative explainers on infrastructure, urban economics, and research fact-checking.*

---

## 9. License

This repository and its entire content catalog, calculation models, and branding are **Private and Proprietary**.  
Copyright © 2010–2026 **OneMint**. All rights reserved.

Unauthorized copying, redistribution, mirroring, or commercial exploitation of this codebase or content without prior written permission is strictly prohibited.
