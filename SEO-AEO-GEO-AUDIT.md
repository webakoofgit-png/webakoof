# Webakoof SEO, AEO and GEO audit

- **Date** 3 December 2026
- **Branch** `seo-aeo-geo`
- **Production** Read-only audit of https://webakoof.com/. Changes await release approval.

## Baseline and findings

- TanStack Start renders public routes on the server through Vite and Nitro. Page-specific titles, descriptions, canonicals, Open Graph data, X Cards and JSON-LD already exist. CMS-backed lists and detail routes are linked and present in the initial HTML. The audit covered the homepage, about, services list and six service pages, portfolio list and case studies, blog list and articles, contact and the two legal pages.
- The initial-HTML crawl found 88 production and 49 local sitemap URLs. Every listed URL returned 200 with one H1, one main landmark, image alt attributes and social metadata. Titles, descriptions and canonicals were unique in each inventory. Missing root, service, portfolio and blog test URLs returned 404. This checks markup presence. Individual alt quality, all outbound destinations and browser rendering on every production detail page still need review.
- Production sitemap and robots returned 200. Robots allows public assets and lists the sitemap, with admin and API disallows. Anonymous admin access redirects to login. Published projects and date-eligible published posts feed the sitemap from the same content source as the public routes. The built-in domain-name guide appears as a fallback when a published CMS entry is absent. Confirm its intended unpublishing behavior before changing that policy.
- Plain HTTP redirects to HTTPS. The HTTPS www homepage returned 200 and duplicated the apex homepage. The www HTTP hop went to HTTPS www. The implementation adds an application-level redirect. Configure a single-hop redirect at the host after deployment approval and verify static paths there too.
- Service answers were published in JSON-LD but collapsed Radix content was absent from initial visible-page markup. The homepage graph also emitted a one-item breadcrumb. Nested detail breadcrumbs skipped their listing page, and schema publisher/provider references lacked a shared identity.
- Blog schema hard-coded an editorial byline and emitted a database row modification time. A CMS import or workflow action can change that timestamp without a substantive editorial edit. A genuine content revision timestamp is needed before displaying modified dates or emitting sitemap lastmod. Portfolio content has a similar need. Current sitemap omits dates.
- The homepage includes one existing GA4 configuration. Search Console ownership, analytics consent and property settings are account-side and were unavailable for inspection. Existing privacy copy is marked as a draft and should be reviewed with the actual analytics and enquiry providers.
- Production displayed Webakoof by Praavi Consultants, a Pune address, phone and email. The About page already explains the division relationship. The local and production CMS inventories differ. Business Profile ownership, the exact service area and the current claims about experience and project counts need business confirmation.

## Changes on this branch

| Files | Improvement |
| --- | --- |
| `src/server.ts` | Permanent www-to-apex redirect for GET and HEAD with path, query and existing legacy redirect destinations preserved. |
| `src/lib/seo.ts`, `src/routes/contact.tsx`, `src/routes/services.$slug.tsx`, `src/routes/portfolio.$slug.tsx`, `src/routes/blog.$slug.tsx` | Stable graph identifiers, typed About and Contact pages, multi-level breadcrumbs, consistent provider and publisher references, encoded dynamic canonicals, visible article publication date and byline alignment, and contact-page ProfessionalService data sourced from published CMS details. |
| `src/data/services.ts`, `src/components/services/services-page.tsx`, `src/components/ui/accordion.tsx` | Buyer questions cover scope, timing, WordPress and React, static and dynamic rendering, checkout, gateways, AI search and AMC. Answers are present in server-rendered page HTML and use the existing accordion. Pricing and support details depend on the agreed scope. |
| `src/components/portfolio/portfolio-page.tsx` | Case studies link to services already associated with them in project data. Existing screenshots, challenges, approach, project descriptions and enquiry CTA are retained. |
| `src/components/home/home-page.tsx`, `public/developer-office-hero.webp` | Added a WebP source for the existing local/default hero image with its PNG fallback. The source is 168,802 bytes versus 1,996,996 bytes for PNG, a 91.5% reduction. The CMS can select a different hero, so the improvement applies where the default image is used. |
| `src/lib/analytics.ts`, `src/routes/__root.tsx`, `src/components/home/site-chrome.tsx`, `src/components/contact/contact-page.tsx` | Reused the existing GA tag for WhatsApp, phone, email, consultation, portfolio and service enquiry clicks. The lead event follows successful submission. These custom calls send event names without form fields, contact details or destination URLs. |
| `tests/seo.spec.ts`, `SEO-BLOG-DRAFTS.md` | Regression checks for FAQ rendering and GA4 event queueing, plus eight unpublished editorial drafts. |

## Editorial inventory and approvals

Production sitemap articles cover business website planning, domain selection, useful website measurement and an e-commerce product page checklist. The local CMS additionally covers website speed, redesign warning signs, custom admin panels, WordPress versus custom code, SEO-friendly websites, e-commerce development, choosing a Pune developer, website benefits, static versus dynamic sites and development cost in India. The domain guide is shared. Review overlaps before deciding whether to revise an article or establish a new URL. The SEO/AEO/GEO, practical AI-search and AMC topics are candidates for distinct articles. Approve authors and reviewers, first-hand examples, client screenshot permissions, actual project outcomes and business commitments before publishing. Confirm the Google Business Profile, address, service areas and support scope.

## Search Console and GA4 follow-up

1. Preserve the supplied three-month generative AI baseline of 49 impressions, zero clicks and 0% CTR. Record matching date ranges, country and device when comparing.
2. In Search Console, check the site's participation setting for Google Search generative AI features and verify the correct domain property. After approved release, submit the canonical sitemap and inspect the home, two service URLs, a blog and a project. Check Google-selected canonical, crawl date, indexability, rendered copy and snippets.
3. Review sitemap processing, Page Indexing, crawl stats, duplicate host URLs and unusual 404s. Log the release date and follow impressions, clicks and CTR by landing page for successive comparable periods.
4. Verify the custom events in GA4 DebugView. Confirm one lead event per accepted form. Audit Enhanced Measurement and URL redaction for any automatically collected outbound link data. Approve key-event configuration and privacy disclosure.
5. Capture field LCP, INP and CLS in Search Console or CrUX after enough traffic accumulates. Use identical device, network and cache conditions for before/after lab measurements, including the actual CMS-selected hero on production.

[Google Search Central's guide to generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Verification results

| Check | Result |
| --- | --- |
| Initial HTML and crawl controls | Before changes, the live crawl covered 88 production URLs and the local crawl covered 49. After changes, the local production build returned 200 on all 49 sitemap URLs with distinct titles, descriptions, canonicals and one H1 per page. Robots returned 200, and four invalid routes returned 404. |
| Structured data | The JSON-LD graph parsed on every local sitemap URL. The check found Organization, WebSite, WebPage, AboutPage, ContactPage, ProfessionalService, Service, FAQPage, BlogPosting and BreadcrumbList. Google Rich Results Test and deployed URL Inspection remain manual. |
| Canonical redirect | Local production build returned 301 for a request to www with a legacy path and query. The Location header pointed directly to the expected apex destination. Live redirect behavior will change only after an approved release. |
| Browser regression tests | Both new tests passed against the local production build, covering FAQ expansion and the GA4 consultation-event queue. Existing desktop and mobile navigation tests and the public portfolio fixture test also passed. |
| Contact enquiry | The browser flow saved a local enquiry and changed its admin status with the external email request stubbed. The broader combined test later failed on an authenticated upload request. |
| CMS and dynamic sitemap | Authenticated API tests used a temporary local QA account to verify draft, publish, unpublish and delete for a test project and a test article, including sitemap inclusion and removal. The test content and account were removed. |
| Existing suite | Initial run of 38 selected tests recorded 16 passed, 17 failed, one skipped and four did not run. Failures included fixture expectations such as the excluded Aurora Botanics URL and a stale healthcare card count, plus local origin/session issues. Retrying the combined admin UI flows produced session errors and hit the local sign-in rate limit. Full-suite green status is pending. |
| Homepage performance | On the same local production build with a 50 ms latency and roughly 1.9 Mbps download throttle, a single cold run per variant measured desktop LCP at 11.98 s with PNG and 3.85 s with WebP, and mobile LCP at 11.79 s and 3.81 s. CLS was 0 in all four runs. Third-party requests were blocked in this controlled comparison. LCP remains above the 2.5 s target under this throttle. Production field metrics and INP were not measured. |

The branch also adds in-context links from selected existing blog articles to the corresponding services and revises the website development and SEO descriptions to reflect the Pune business location.

The desktop and mobile Chrome crawl completed for all 49 local sitemap URLs at 1440 px and 390 px. Every checked page hydrated, had one main H1 and the expected canonical, and passed the overflow check. The production build, TypeScript check and lint command passed. Lint reported 11 existing Fast Refresh warnings. The one-line formatting correction in `src/lib/cms/defaults.ts` cleared the lint error next to the default hero configuration. The in-context article links live in `src/components/blog/blog-page.tsx` and the Pune descriptions in `src/data/service-copy.ts`.
