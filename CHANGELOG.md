# Collaboration Changelog

Append one entry per completed unit of work. Newest entries go first. This file records both assistant and human changes without replacing Git history.

### 2026-10-05 — Codex — Prepare consent-gated GA4 and quote tracking

- Verified G-1DD05NEHH7 against Wavlon property 557408052 and wavlonlasers.com web stream. Installed in shared consent script.
- Seven quote forms emit generate_lead after server success. Phone/email clicks use a separate event. Explicit payloads exclude form values and query strings; advertising remains disabled.
- Updated cookie/privacy notices. Six mocked browser scenarios and 60-route SEO validation pass.
- Production activation, enhanced-measurement review, key-event setup and Search Console verification remain unconfirmed. See documentation/analytics/week-one-2026-10-05.md.
### 2026-09-29 — Codex — Align SEO metadata and canonical URLs

- Scope: Aligned absolute canonical, Open Graph and structured-data page URLs with Vercel's existing slashless routes; excluded three noindex legal pages from the sitemap, leaving 54 indexable URLs; shortened 16 long titles and refreshed 21 descriptions; distinguished the MFSC 6000 cabinet variant; repaired one retired internal link and one missing section anchor; aligned 14 HTML redirect destinations.
- Maintenance: Added a shared URL normalizer and SEO checker; updated source/head generators and sitemap-presence checks; corrected stale CLAUDE and build-script guidance. Audit details are in documentation/seo/2026-09-29-audit.md.
- Validation: All 54 proposed canonical URLs return HTTP 200 directly on production. SEO checks pass for 54 sitemap routes, 81 HTML files, 14 redirects, 67 JSON-LD blocks and 32 inline scripts. Shared sync verifies 59 headers/main landmarks/footers. Scratch generator runs retain normalized canonical URLs, distinct cabinet metadata and 54 unique sitemap entries. Syntax and diff checks pass.
- Preserved: Hosting configuration, approved hero artwork, machine specifications, public product lineup, dormant welding exclusions and consent-gated analytics.
- Git: codex/technical-seo, based on origin/main 8c00e80. Product commit 03ef778 pushed; PR #55 opened. Both Vercel checks passed and the product preview is Ready. A documentation-only status record follows.
- Remote/deploy: Product preview dpl_8MbwbvivFvGDcJ45Vf9HEnKc6boo is Ready. Protected preview HTML could not be fetched, including through the Vercel connector; source checks and deployment status are verified. Production has not been changed by this pass. Publish after release authorization.
- Follow-up: Review preview, then publish and verify. Permanent server redirects require a separately authorized vercel.json change. Search Console verification and GA4 activation remain dependent on access/inputs.

### 2026-09-08 02:53 EDT — Codex — Publish current product naming and partner solutions

- Scope: Merged the retired-name cleanup and secondary partner-solution integration through PR #53 and verified the connected production deployment. This record adds no further product changes.
- Validation: Both Vercel pull-request checks passed; production reached Ready and received the `wavlonlasers.com` alias; the homepage, Machines, Contact, Financing, Applications, Resources, Parts, sitemap, `llms.txt`, and both dormant welding routes returned HTTP 200; live markers confirmed the current machine names and partner links; retired public product-name and welding-route exclusions passed; the dormant welding pages retain `noindex,follow`; deployment logs were clean.
- Git: PR #53 merged as `7a06891`; product commit `28194bd`.
- Remote/deploy: Live at https://wavlonlasers.com. Vercel deployment: https://wavlon-lasers-website-ljza0kkga-infinara.vercel.app.
- Follow-up: Continue the technical SEO sprint with high-impact titles/descriptions and redirect/canonical review for retired model URLs.

### 2026-09-08 02:44 EDT — Codex — Retire legacy public product names and connect partner solutions

- Scope: Replaced the former Wavlon S-Series, P-Series, X-Series, and T-Series references across public pages, forms, application recommendations, automation compatibility content, buyer resources, chat knowledge, structured data, and reusable components with the current ProCut, PowerCut, UltraCut, TubeCut Double Chuck, and TubeCut Triple Chuck names.
- Welding: Removed the W-Series / laser-welder offering from public navigation, forms, application cards, resources, chat knowledge, `llms.txt`, and `sitemap.xml`. The two existing welding pages remain available as dormant reference pages with `noindex,follow` so they can be restored deliberately later.
- Partner solutions: Added a shared Secondary Solutions mega-menu panel and responsive Machines-hub section for Rise Tek Machinery press brakes and Machinists' Vault consumables/tooling. Added the destinations to mobile navigation and the shared footer, and linked the parts catalogue directly to Machinists' Vault's fiber-laser consumables collection.
- Accuracy: Preserved genuine BOCI BLT T-Series cutting-head names, which are component model names rather than retired Wavlon machine names. Replaced unsupported legacy thickness/compatibility claims with configuration-review language.
- Files: Shared header/footer partials and their 59 generated page copies; machine, application, industry, contact, financing, parts, resources, buyer-guide, about, automation, chat, structured-data, sitemap, instruction, and component files; `CLAUDE.md`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Shared sync verified 59 headers, 59 main landmarks, and 59 footers; JavaScript syntax checks passed; 32 inline scripts and 67 JSON-LD blocks parsed across 81 HTML files; all 57 sitemap routes resolve locally; the sitemap, `llms.txt`, shared header, and shared footer contain no public welding references; both dormant welding pages retain `noindex,follow`; retired-name audit found only legitimate BOCI BLT T-Series references; `git diff --check` passed apart from line-ending notices.
- Git: `codex/current-products-secondary-solutions`; commit, pull request, and production deployment follow with this record.
- Remote/deploy: Production remains unchanged until the reviewed branch is merged.
- Follow-up: After publishing, begin the next technical SEO unit with high-impact title/description improvements and redirect/canonical review for retired model URLs.

### 2026-09-08 02:03 EDT — Codex — Publish homepage laser-welder removal

- Scope: Merged the reviewed homepage-only Air-Cooled W-Series card removal through PR #51 and verified the connected production deployment. This record adds no further product changes.
- Validation: Both Vercel pull-request checks passed; the production deployment reached Ready and received the `wavlonlasers.com` alias; the live homepage contains five machine-lineup cards and no W-Series card; the preserved W-Series product page returns HTTP 200; the deployment error-log scan was clean.
- Git: PR #51 merged as `c47629c`; product commit `e637f97`.
- Remote/deploy: Live at https://wavlonlasers.com. Vercel deployment: https://wavlon-lasers-website-3b3p8q2e4-infinara.vercel.app.
- Follow-up: Resume the technical SEO sprint, beginning with malformed internal links, sitemap/indexing conflicts, duplicate metadata, and high-impact title/description improvements.

### 2026-09-08 02:00 EDT — Codex — Remove laser welder from homepage lineup

- Scope: Removed the Air-Cooled W-Series laser-welder card from the homepage machine grid at the owner's request.
- Preserved: The W-Series product page, welding hub, navigation entries, footer link, applications content, and product assets remain available; this is a homepage-only removal so the product can be restored later without rebuilding it.
- Files: `index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Shared sync verified 59 headers, 59 main landmarks, and 59 footers with zero drift; the homepage now contains five machine-lineup cards and no W-Series machine card; inline JavaScript and JSON-LD parse successfully; `git diff --check` passed apart from the repository line-ending notice.
- Git: `codex/remove-homepage-welder`; commit and push follow with this record.
- Remote/deploy: Production remains unchanged until the focused pull request is merged.
- Follow-up: Publish this homepage-only removal, then resume the planned technical SEO sprint.

### 2026-09-07 16:37 EDT — Codex — Publish accessibility and mobile conversion improvements

- Scope: Merged the reviewed accessibility and mobile-conversion pass through PR #49 and verified the connected production deployment. This record adds no further product changes.
- Validation: Both Vercel pull-request checks passed; the production deployment reached Ready and received the `wavlonlasers.com` alias; the live homepage, contact, financing, and ProCut routes returned HTTP 200 with the expected skip landmark, mobile conversion dock, labelled form, FAQ accordion, and accessible dismiss controls; the live shared CSS and navigation JavaScript returned HTTP 200 with the new behavior; the deployment error-log scan was clean.
- Git: PR #49 merged as `d6a12c5`; product commit `9c71eff`.
- Remote/deploy: Live at https://wavlonlasers.com. Vercel deployment: https://wavlon-lasers-website-4hqh2ip3u-infinara.vercel.app.
- Follow-up: The next self-contained priority is retired model-name cleanup where replacements are already verified. GA4 activation and the W-Series product render still require owner-provided inputs.

### 2026-09-07 16:34 EDT — Codex — Improve accessibility and mobile conversion paths

- Scope: Upgraded the shared site shell and lead forms for keyboard, screen-reader, reduced-motion, and mobile visitors without redesigning product content or changing machine specifications.
- Navigation: Added a skip link and verified `main` landmark target to every shared page; synchronized expanded, hidden, control, and accessible-label states across desktop mega menus, support/resource dropdowns, the mobile drawer, and mobile accordions; added Escape, Arrow Down, focus-exit, outside-click, and resize behavior.
- Mobile conversion: Added a persistent, safe-area-aware Call / Get a Quote dock on mobile. Existing product quote bars now take priority while visible, use compact 44 px controls, and have SVG dismiss icons with accessible names.
- Forms and content: Re-enabled native required/email validation across all lead forms; associated labels, stable field names, contact autocomplete hints, and live success announcements; converted the financing FAQ to an accessible button/region accordion.
- Visual accessibility: Added high-contrast focus indicators, improved muted-text contrast, larger navigation targets, anchored in-page focus targets below the fixed header, and a reduced-motion mode.
- Files: `_partials/header.html`; `_partials/footer.html`; `shared.css`; `nav.js`; `build.js`; 59 regenerated pages; the 10 pages containing lead forms; `financing/index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Shared sync verified 59 headers, 59 main landmarks, and 59 footers with zero drift; JavaScript syntax checks passed; a static audit verified 59 pages, 11 forms, 75 labelled and named controls, 1,665 images with alternative text, 717 named buttons, unique IDs, and valid ARIA references; all 59 sitemap URLs returned HTTP 200 locally; `git diff --check` passed apart from repository line-ending notices.
- Git: `codex/accessibility-mobile-conversion`; commit and push follow with this record.
- Remote/deploy: Production remains on the previously verified deployment until this focused branch is reviewed and merged.
- Follow-up: Publish this pass, verify the production routes and shared accessibility assets, then continue with retired model-name cleanup only where current replacement facts are already verified. GA4 activation and the W-Series product render still require owner-provided inputs.

### 2026-09-07 16:09 EDT — Codex — Publish large gallery and shared-menu image optimization

- Scope: Merged the reviewed large-gallery and shared-menu image optimization through PR #47 and verified the connected production deployment. This record adds no further product changes.
- Performance: Forty-two browser-delivery assets now total 3,625,014 bytes instead of 81,002,711 bytes, a 95.5% reduction. The repository audit still reports zero customer-visible raster references larger than 1 MB.
- Validation: Both Vercel pull-request checks passed; the production deployment reached Ready; the live homepage, ProCut, PowerCut, and laser-head controller routes returned HTTP 200 and referenced the optimized WebP assets; three representative live assets returned HTTP 200 with the expected `image/webp` content type.
- Git: PR #47 merged as `37c4670`; product commit `c0cc57e`.
- Remote/deploy: Live at https://wavlonlasers.com. Vercel deployment: https://wavlon-lasers-website-cc3e9z92f-infinara.vercel.app.
- Follow-up: The next self-contained priority is an accessibility and mobile conversion pass. GA4 activation and the W-Series product render still require owner-provided inputs.

### 2026-09-07 16:06 EDT — Codex — Complete large gallery and shared-menu image optimization

- Scope: Created 42 right-sized WebP delivery assets and replaced every customer-visible PNG/JPEG reference larger than 1 MB across the homepage, shared mega menu, machine hubs, ProCut and PowerCut galleries, TubeCut Double Chuck hero, machine showcase, BOCI/controller technology pages, and reusable component fragments.
- Performance: The 42 replaced delivery images fall from 81,002,711 bytes to 3,625,014 bytes in total, a 95.5% reduction. The three shared mega-menu machine images now total 138,026 bytes instead of 4,806,497 bytes and are consistently injected into all 59 shared headers.
- Files: 42 new `assets/*-optimized.webp` files; `_partials/header.html`; `header.html`; 59 regenerated shared-header pages; affected machine, gallery, technology, internal quotation, and component HTML; `CHANGELOG.md`; `HANDOFF.md`.
- Preserved: Every original PNG remains available as a source master. Existing product composition, copy, galleries, Open Graph images, and structured-data image URLs are unchanged; only browser-visible delivery references changed.
- Validation: Sampled the optimized ProCut, PowerCut, and BOCI artwork visually; verified all 42 images have valid metadata and a maximum width of 1,600 px; parsed inline JavaScript and JSON-LD on all 64 changed HTML files; verified 267 optimized references resolve; confirmed zero remaining customer-visible raster references over 1 MB; shared sync verified 59 headers and footers; all 59 sitemap routes and 42 new assets returned HTTP 200 locally; `git diff --check` passed apart from repository line-ending notices.
- Git: `codex/gallery-image-performance-2`; commit and push follow with this record.
- Remote/deploy: Pending feature-branch push, pull request, and Vercel preview. Production remains on the previously verified deployment.
- Follow-up: After preview approval, publish this performance pass. The next self-contained priority is an accessibility and mobile conversion pass; GA4 and the W-Series render still require owner-provided inputs.

### 2026-09-07 15:28 EDT — Codex — Publish homepage and technology image improvements

- Scope: Merged the reviewed image-delivery improvement through PR #45 and verified the connected production deployment. This record adds no further product changes.
- Validation: Both Vercel pull-request checks passed. The production deployment reached Ready, `wavlonlasers.com` returned HTTP 200 with the correct hero preload and no stale machine-image preloads, the live 3D controller page referenced the optimized WebP, and the live asset returned HTTP 200 as `image/webp` at 127,264 bytes.
- Git: PR #45 merged as `78a10b9`; product commit `d0e179f`.
- Remote/deploy: Live at https://wavlonlasers.com. Vercel deployment: https://wavlon-lasers-website-dktxvhkqb-infinara.vercel.app.
- Follow-up: Continue optimizing the remaining large gallery assets in measured groups; obtain the real GA4 Measurement ID and W-Series product render before completing those two blocked enhancements.

### 2026-09-07 15:24 EDT — Codex — Improve homepage and technology image delivery

- Scope: Replaced two stale homepage machine-image preloads with the actual first hero scene, added intrinsic dimensions and asynchronous decoding to all three hero images, and served four oversized technology illustrations as right-sized WebP assets.
- Performance: The four technology images referenced by the 3D cutting, 3D controller, tube cutting head, and tube controller pages fall from 28,335,306 bytes to 280,912 bytes in total, a 99.0% reduction. The homepage no longer eagerly downloads 2,595,725 bytes of below-the-fold card art and instead preloads its 75,488-byte LCP hero image.
- Files: `index.html`; the affected BOCI/controller technology pages; four new `assets/*-optimized.webp` files; `CHANGELOG.md`; `HANDOFF.md`.
- Preserved: Original source PNG files remain available, product copy and visual composition are unchanged, and deferred hero slides remain lazy-loaded.
- Validation: `npm.cmd run sync` verified 59 shared headers and footers with zero drift; inline JavaScript and JSON-LD parsed on all five affected pages; stale high-cost references returned zero matches; the five pages and five optimized assets returned HTTP 200 locally; `git diff --check` passed apart from repository line-ending notices.
- Git: `codex/technology-image-performance`; commit and push follow with this record.
- Remote/deploy: Production still serves the already-published PR #44 changes. This performance sprint is pending branch push, pull request, and Vercel preview.
- Follow-up: Review the preview, then merge the focused performance PR to publish it.

### 2026-09-07 15:20 EDT — Codex — Publish credibility and conversion sprint

- Scope: Merged approved PR #44 to `main`, triggering the connected production deployment. No additional product changes were made in this deployment record.
- Validation: Both pull-request checks passed; Vercel reported the production deployment Ready and attached the `wavlonlasers.com` production alias.
- Git: PR #44 merged as `b67cfe4`.
- Remote/deploy: Live at https://wavlonlasers.com. Vercel deployment: https://wavlon-lasers-website-i2qkoj0zc-infinara.vercel.app.
- Follow-up: Continue with the next self-contained improvement that does not require a missing analytics ID or new W-Series render.

### 2026-09-07 03:06 EDT — Codex — Publish first improvement sprint preview

- Scope: Published the completed credibility and conversion sprint to a focused GitHub review branch and opened PR #44. No additional product changes were made in this publishing record.
- Files: `CHANGELOG.md` and `HANDOFF.md` record the review state; the product scope remains commit `a024696`.
- Validation: Both GitHub/Vercel checks passed and the Vercel deployment reached Ready. The preview alias is protected by Vercel authentication, so public command-line content inspection was not available; the local route and content validations in the implementation record remain authoritative.
- Git: `codex/credibility-conversion-sprint`; product commit `a024696`; PR #44.
- Remote/deploy: Branch pushed to GitHub. Review at https://github.com/KartarC/wavlon-lasers-website/pull/44. Vercel preview is Ready at https://wavlon-lasers-website-git-codex-credibility-con-04cd73-infinara.vercel.app. Production is unchanged.
- Follow-up: Review and merge PR #44 when approved. The merge to `main` will trigger the production deployment.

### 2026-09-07 03:02 EDT — Codex — Improve homepage focus, product credibility, and quote reliability

- Scope: Reduced the homepage carousel from eight messages to three buyer-focused machine scenes (portfolio, sheet lasers, and tube lasers); preserved the approved real-machine artwork; corrected homepage encoding artifacts and retired WD-3015E copy; replaced the unrelated laser-head image on the W-Series card with an honest laser-welding application image.
- Credibility: Removed the unsupported 160 kW UltraCut claim from the machines hub, UltraCut hero, product callout, comparison table, and quote selector. Standard UltraCut coverage now remains 3–20 kW, while non-standard requests are explicitly subject to engineering review. Replaced conflicting generic BOCI IP65/IP67 and “World #1” language with model-specific, configuration-dependent wording.
- Lead handling: Repaired the secondary ProCut form’s invalid smart-quote JavaScript and assigned its current-series source value. Added HTTP failure checks to the UltraCut, TubeCut Double Chuck, TubeCut Triple Chuck, W-Series, and Tower System quote forms so a failed API request can no longer display a false success state. Updated `CLAUDE.md` to reflect the current ProCut source values and preserve historical reporting context.
- Files: `index.html`; `machines/index.html`; `technologies/index.html`; current machine pages for ProCut, UltraCut, TubeCut Double Chuck, TubeCut Triple Chuck, W-Series, and Tower System; `CLAUDE.md`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: `npm.cmd run sync` verified 59 shared headers and footers with zero drift; all affected inline JavaScript parsed successfully; all nine affected routes plus the replacement welding image returned HTTP 200 from a local static server; the homepage has exactly three scenes, three controls, and a 03 total; scoped unsupported/malformed claims returned zero matches; `git diff --check` passed apart from repository line-ending notices.
- Git: `codex/credibility-conversion-sprint`; commit and push follow with this record.
- Remote/deploy: Production is unchanged. Feature-branch push, pull request, and Vercel preview verification are pending.
- Follow-up: Supply the real GA4 Measurement ID before enabling consent-based analytics. Replace the W-Series application photo with a real Wavlon product render when one is available.

### 2026-08-20 12:24 EDT — Codex — Publish ultra-wide slide 1 framing fix

- Scope: Merged the slide 1 ultra-wide framing correction through PR #37 and verified production. On displays 1800 px and wider, the existing UltraCut artwork remains large but anchors to the showroom floor so the complete machine is visible instead of being cropped at the bottom.
- Files: No product files changed in this deployment-record step; `CHANGELOG.md` and `HANDOFF.md` record the verified final state.
- Preserved: The v6 slide 1 asset, slides 2–8, hero copy, navigation, carousel behavior, and all unrelated modified or untracked work remain unchanged.
- Validation: Vercel reported success for product commit `eb1daea`; the production homepage returned 200, contained the scoped ultra-wide rule exactly once, referenced `/assets/hero-scene-portfolio-v6.webp` exactly once, and served the live asset as `image/webp` at 75,488 bytes.
- Git: PR #37 squash-merged to `main` as `eb1daea`; this deployment record follows on `codex/hero-ultrawide-deployment-log`.
- Remote/deploy: Vercel production check passed at https://vercel.com/infinara/wavlon-lasers-website/8fvCRqGjCec1FQHNbDjaHZbPYyv4; live at https://wavlonlasers.com.
- Follow-up: Keep the slide 1 ultra-wide bottom anchor unless the hero artwork is replaced or the owner requests a different large-screen composition.
### 2026-08-20 12:18 EDT — Codex — Fix slide 1 framing on ultra-wide screens

- Scope: Added a slide-specific large-screen framing rule so homepage slide 1 remains a large product showcase while anchoring the UltraCut to the showroom floor on displays 1800 px and wider. This prevents the machine from being cropped at the bottom without shrinking it or changing the composition on ordinary desktop screens.
- Files: `index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Preserved: The existing `hero-scene-portfolio-v6.webp` artwork, slides 2–8, hero copy, navigation, carousel behavior, and all unrelated modified or untracked work remain unchanged.
- Validation: Simulated the slide 1 crop at the supplied ultra-wide aspect ratio and visually confirmed the full machine and floor remain visible; confirmed one scoped responsive rule, one v6 asset reference, eight unique scene definitions, balanced CSS braces, and a clean scoped diff.
- Git: `codex/hero-ultrawide-framing`; commit follows with this record.
- Remote/deploy: Pending branch push, pull request, and Vercel verification.
- Follow-up: Merge after Vercel passes, then verify the production homepage serves the responsive rule and the existing v6 asset.
### 2026-08-19 12:49 EDT — Codex — Publish single-machine slide 1

- Scope: Merged the one-machine slide 1 revision through PR #35 and verified production. The hero now presents a single real tracked UltraCut on the showroom floor with no overlapping foreground equipment; slides 2–8 remain unchanged.
- Files: No product files changed in this deployment-record step; `CHANGELOG.md` and `HANDOFF.md` record the verified final state.
- Validation: Vercel reported success for product commit `7b2d57b`; the production homepage returned 200, referenced `/assets/hero-scene-portfolio-v6.webp` exactly once and v5 zero times, and served the live v6 asset as `image/webp` at the expected 75,488 bytes.
- Git: PR #35 squash-merged to `main` as `7b2d57b`; this deployment record follows on `codex/hero-slide1-single-deployment-log`.
- Remote/deploy: Vercel production check passed at https://vercel.com/infinara/wavlon-lasers-website/7ewFW3ou46jZMbiN2tk3AiHzufAH; live at https://wavlonlasers.com.
- Follow-up: Keep slide 1 to one foreground machine unless the owner explicitly requests another composition.
### 2026-08-19 12:46 EDT — Codex — Reduce slide 1 to one flagship machine

- Scope: Removed the remaining two-machine overlap from homepage slide 1 and replaced it with one real tracked UltraCut render positioned on the right side of the existing showroom floor. Increased negative space and preserved the dark copy zone. Slides 2–8 are unchanged.
- Files: `assets/hero-scene-portfolio-v6.webp`; `index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Visually reviewed the single-machine composition; confirmed the WebP is 1672×941 and 75,488 bytes; confirmed one v6 reference and all eight carousel scenes; `git diff --check` passed.
- Git: `codex/hero-slide1-single-machine`; commit follows with this record.
- Remote/deploy: Pending branch push, pull request, and Vercel verification.
- Follow-up: Merge after the preview passes, then verify the live homepage uses the v6 slide 1 asset.
### 2026-08-18 15:40 EDT — Codex — Publish decluttered and restored hero scenes

- Scope: Merged the approved hero decluttering through PR #33 and verified production. Slide 1 now shows only one real ProCut and one real TubeCut Triple Chuck; slides 2 and 3 use the restored v2 artwork; slides 4–8 use their background-only source plates without the added foreground machines.
- Files: No product files changed in this deployment-record step; `CHANGELOG.md` and `HANDOFF.md` record the verified final state.
- Validation: Vercel reported success for product commit `ef026a5`; the production homepage returned 200 and referenced each of the eight intended assets exactly once; all eight live assets returned 200 as `image/webp` with the expected byte sizes.
- Git: PR #33 squash-merged to `main` as `ef026a5`; this deployment record follows on `codex/hero-declutter-deployment-log`.
- Remote/deploy: Vercel production check passed at https://vercel.com/infinara/wavlon-lasers-website/DpPAqBc3P5cfGmZS9JkAYUpBDV3o; live at https://wavlonlasers.com.
- Follow-up: Keep slides 2 and 3 on the approved v2 artwork and slides 4–8 free of added foreground machines unless the owner explicitly changes direction.
### 2026-08-18 15:37 EDT — Codex — Declutter hero and restore approved scenes

- Scope: Simplified slide 1 from four foreground machines to two real tracked product renders: one ProCut sheet laser and one TubeCut Triple Chuck. Restored the previously approved v2 Sheet Lasers and Tube Lasers artwork for slides 2 and 3. Removed the added foreground hero equipment from slides 4–8 by switching them to optimized copies of the existing background-only source plates.
- Files: `assets/hero-scene-portfolio-v5.webp`; five new `assets/hero-ai/*-background.webp` files; `index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Preserved sources: The untracked `assets/hero-ai/*-bg.png` source plates remain untouched and uncommitted; the approved v2 sheet and tube assets were reused without modification.
- Validation: Visually reviewed the two-machine slide 1 composition and all five background-only source plates; confirmed all eight referenced hero assets are 1672×941, every intended reference appears exactly once, all eight carousel scenes remain, and `git diff --check` passes.
- Git: `codex/hero-declutter-restore-scenes`; commit follows with this record.
- Remote/deploy: Pending branch push, pull request, and Vercel verification.
- Follow-up: Merge after the preview passes, then verify the live homepage references the restored and background-only assets.
### 2026-08-18 15:24 EDT — Codex — Publish accurate three-product sheet hero

- Scope: Merged the sheet-lineup correction through PR #31 and verified production. The Sheet Lasers hero now presents one tracked real render for each advertised family: ProCut, PowerCut/WL-F, and UltraCut.
- Files: No product files changed in this deployment-record step; `CHANGELOG.md` and `HANDOFF.md` record the verified final state.
- Validation: Vercel reported success for product commit `1ccb52e`; the production homepage returned 200 and referenced `/assets/hero-scene-sheet-v4.webp` exactly once; the live asset returned 200 as `image/webp` at the expected 85,712 bytes.
- Git: PR #31 squash-merged to `main` as `1ccb52e`; this deployment record follows on `codex/hero-sheet-accuracy-deployment-log`.
- Remote/deploy: Vercel production check passed at https://vercel.com/infinara/wavlon-lasers-website/5eih5rJwMDpkEtXQW4AAZdadrMpd; live at https://wavlonlasers.com.
- Follow-up: Preserve the one-product-per-family lineup and the real tracked renders in future art-direction work.
### 2026-08-18 15:22 EDT — Codex — Correct sheet hero product lineup

- Scope: Replaced the duplicate UltraCut front view in the real-image Sheet Lasers hero with the tracked transparent PowerCut/WL-F render. The scene now accurately presents one ProCut, one PowerCut, and one UltraCut system, all grounded on the same showroom floor; no generative machine imagery is used.
- Files: `assets/hero-scene-sheet-v4.webp`; `index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Visually reviewed the corrected three-product lineup; confirmed the WebP is 1672×941 and 85,712 bytes; focused asset, reference, eight-scene, and `git diff --check` checks passed.
- Git: `codex/hero-sheet-product-accuracy`; commit follows with this record.
- Remote/deploy: Pending branch push, pull request, and Vercel verification.
- Follow-up: Merge after the preview passes, then verify the live v4 sheet asset.

### 2026-08-18 15:18 EDT — Codex — Publish real-machine homepage hero scenes

- Scope: Merged the reviewed real-machine hero rebuild through PR #29 and verified production. The portfolio, Sheet Lasers, and Tube Lasers scenes now use tracked real Wavlon product cutouts; AI is limited to the empty showroom plate, and every machine is visibly grounded below the wall/floor junction.
- Files: No product files changed in this deployment-record step; `CHANGELOG.md` and `HANDOFF.md` record the verified final state.
- Validation: Vercel reported success for product commit `fdddb6e`; the production homepage returned 200 and referenced each new asset exactly once; all three live WebPs returned 200 as `image/webp` with the expected 107,936, 85,360, and 107,298-byte sizes.
- Git: PR #29 squash-merged to `main` as `fdddb6e`; this deployment record follows on `codex/hero-real-machine-deployment-log`.
- Remote/deploy: Vercel production check passed at https://vercel.com/infinara/wavlon-lasers-website/BYgMt1GCM92hwYF2srHuT5UGVbDA; live at https://wavlonlasers.com.
- Follow-up: For future art direction, preserve the real machine cutouts and adjust only scale, order, or placement unless the owner supplies replacement renders.
### 2026-08-18 15:12 EDT — Codex — Rebuild hero scenes from real machine renders

- Scope: Replaced the first three homepage hero artworks with deterministic composites made from the actual transparent Wavlon ProCut, UltraCut, TubeCut Double Chuck, and TubeCut Triple Chuck renders. AI was used only for an empty showroom background plate; no machine body, geometry, logo, or product text was generated. All machines now sit below a clear wall/floor junction with contact shadows and consistent showroom perspective.
- Files: `assets/hero-scene-portfolio-v4.webp`; `assets/hero-scene-sheet-v3.webp`; `assets/hero-scene-tube-v3.webp`; `index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Source renders: `Wavlon ProCut Front.-transparentpng.png`; `UltraCut Serie _ Transparent.png`; `ultracut-machine-front.webp`; `tubecut-double-chuck-view-01.png`; `tubecut-triple-chuck-view-01.png`.
- Validation: Visually reviewed all three final compositions; confirmed each WebP is 1672×941; confirmed the homepage references exactly the three new versioned assets and retains all eight carousel scenes; focused asset checks and `git diff --check` passed.
- Git: `codex/hero-real-machine-composites`; commit follows with this record.
- Remote/deploy: Pending branch push, pull request, and Vercel verification.
- Follow-up: Merge after the Vercel preview passes, then verify the production homepage and all three live assets.
### 2026-08-18 14:49 EDT — Codex — Publish corrected portfolio hero staging

- Scope: Merged the reviewed portfolio correction through PR #27 and verified the production homepage now serves the rebalanced v3 artwork with both tube systems visibly grounded on the showroom floor and improved Wavlon branding.
- Files: No product files changed in this deployment-record step; `CHANGELOG.md` and `HANDOFF.md` record the verified final state.
- Validation: Vercel reported success for product commit `1ea8cf5`; the live homepage returned 200 and referenced `/assets/hero-scene-portfolio-v3.webp`; the live asset returned 200 as `image/webp` at 75,886 bytes.
- Git: PR #27 squash-merged to `main` as `1ea8cf5`; this deployment record follows on `codex/hero-portfolio-deployment-log`.
- Remote/deploy: Vercel production check passed at https://vercel.com/infinara/wavlon-lasers-website/BkdSYmXgm1ychjVvbBvUwLsCovyj; live at https://wavlonlasers.com.
- Follow-up: None unless the owner requests another focused visual adjustment.

### 2026-08-18 14:46 EDT — Codex — Correct portfolio hero floor placement and branding

- Scope: Re-edited the homepage portfolio hero after the rear tube laser appeared mounted on the showroom wall. Repositioned both tube systems onto a clearly visible shared floor plane with support legs and contact shadows, rebalanced the five-machine foreground/midground arrangement, and used the official Wavlon logo as the branding reference. Preserved the clean left copy zone and retained the prior v2 asset for rollback.
- Files: `assets/hero-scene-portfolio-v3.webp`; `index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Visually reviewed the corrected composition and logo placements; confirmed the optimized WebP is 1672×941 and 75,886 bytes; confirmed the homepage uses the v3 reference and retains all eight carousel scenes; focused `git diff --check` passed.
- Git: `codex/hero-portfolio-floor-branding`; commit follows with this record.
- Remote/deploy: Pending branch push and Vercel preview.
- Follow-up: Merge after the preview passes, then verify the live homepage and v3 asset.

### 2026-08-18 12:24 EDT — Codex — Publish refined homepage hero product scenes

- Scope: Merged the reviewed first-three hero artwork update through PR #24 and verified the exact production output.
- Files: No product files changed in this deployment-record step; `CHANGELOG.md` and `HANDOFF.md` record the final GitHub/Vercel state.
- Validation: Vercel reported success for production commit `1162947`; the live homepage returned 200 and referenced all three versioned hero assets; each live asset returned 200 as `image/webp` with the expected 65,868, 58,564, and 74,080-byte sizes.
- Git: PR #24 squash-merged to `main` as `1162947`; this deployment record is on `codex/hero-product-art-deployment-log`.
- Remote/deploy: Vercel production check passed at https://vercel.com/infinara/wavlon-lasers-website/4nhqguqw1szqXbejdZjQZZKCSWhm; live at https://wavlonlasers.com.
- Follow-up: Review the live hero during normal browsing and treat any further art-direction request as a separate focused change.

### 2026-08-18 12:17 EDT — Codex — Recompose homepage hero product scenes

- Scope: Rebuilt the first three homepage hero artworks as one premium product-showcase family. The portfolio scene now uses a deliberate five-machine depth composition; the sheet scene presents three systems as a coherent lineup; and the tube scene presents only the double-chuck and triple-chuck systems. All scenes use consistent showroom perspective, grounded contact shadows, clear product scale, and an uncluttered dark copy zone on the left. The original hero assets remain untouched for rollback.
- Files: `assets/hero-scene-portfolio-v2.webp`; `assets/hero-scene-sheet-v2.webp`; `assets/hero-scene-tube-v2.webp`; `index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Visually reviewed all three generated compositions; confirmed each optimized WebP is 1672×941; confirmed exactly three new homepage references and all eight carousel scenes remain present; ran `git diff --check`.
- Git: `codex/hero-product-art-direction`; commit follows with this record.
- Remote/deploy: Pending branch push and Vercel preview.
- Follow-up: Review the Vercel preview, then merge through the pull request and verify production.

### 2026-08-18 11:58 EDT — Codex — Redesign homepage hero hierarchy and scene messaging

- Scope: Rebuilt the homepage hero into an editorial split composition with a stable dark copy zone and an unobstructed machine stage. Removed the decorative Three.js canvas to eliminate visual overlap and reduce unnecessary loading. Added dedicated overlines, headings, supporting copy, category labels, and destination links for all eight scenes; the sheet and tube scenes now explicitly say Sheet Laser Cutting Systems and Tube Laser Cutting Systems. Refined the homepage-only navigation so it remains transparent over the hero and becomes white on hover, keyboard focus, or scroll. Added responsive mobile composition and reduced-motion support.
- Files: index.html; assets/home-hero.js; CHANGELOG.md; HANDOFF.md.
- Validation: JavaScript syntax passed; eight scenes match eight controls; all eight scene assets resolve; every scene includes its required content and link attributes; CSS braces balance 235/235; git diff --check passed.
- Git: Committed as e372176 on codex/homepage-hero-redesign; merged through PR #22 as 6037e79.
- Remote/deploy: Vercel preview Ready, then production deployment dpl_F2FehXBSUhp98F5iwtXC5hr6bDGU reached Ready and was aliased to https://wavlonlasers.com.
- Follow-up: Review the live hero visually during normal browsing and log any requested art-direction refinements as a separate change.

### 2026-08-18 — Observed — Human homepage hero scene expansion after the previous handoff

- Scope: Observed newer main-branch commits that were not reflected in the 2026-08-13 handoff: 6e9f8b0 centered the hero typography, 89fca8e added five AI-generated capability scenes and carousel behavior, and f265423 replaced the first hero scenes with sheet and tube lineups. No ownership claimed by Codex.
- Files observed: index.html; assets/home-hero.js; assets/hero-scene-portfolio.webp; assets/hero-scene-sheet.webp; assets/hero-scene-tube.webp; tracked assets/hero-ai/*.webp.
- Git: Already committed on main as 6e9f8b0, 89fca8e, and f265423.
- Workspace note: Untracked assets/hero-ai/*-bg.png source images and assets/powercut-guide/ were preserved and are outside this redesign.
### 2026-08-13 16:20 EDT — Codex — Make homepage hero full-bleed

- Scope: Converted the homepage machine carousel from a padded showroom card to a true edge-to-edge hero. It now uses the existing `assets/machine-floor.png` as the environmental background, with layered gradients and a vignette for readable copy while retaining the existing carousel, CTAs, and mobile composition.
- Files: `index.html`; this collaboration record updates `CHANGELOG.md` and `HANDOFF.md`.
- Validation: `npm.cmd run sync` completed and verified 37 shared headers and footers. Focused diff reviewed; `git diff --check` passes.
- Git: Committed as `b348b85` on `codex/full-width-homepage-hero`; merged through PR #20 as `9c79a17`.
- Remote/deploy: Vercel preview Ready, then production deployment Ready at https://wavlonlasers.com.
- Follow-up: Confirm the live full-width hero after deployment; do not stage the pre-existing untracked `assets/powercut-guide/` directory.
### 2026-07-22 — Claude — Define missing --bg-light CSS token

- Scope: `--bg-light` was referenced 10 times across 7 served pages (`.ssm-item` spec pills, `.series-card-visual`, `.about-story-visual`, `.model-table` zebra rows, `.service-info-box`) but defined nowhere, so all those light-grey panel backgrounds silently fell back to `transparent`. Added `--bg-light: var(--bg-alt);` (aliased to the existing #f8f9fa light grey) to the `:root` token block in `shared.css` — a single-point fix that resolves every current and future usage.
- Files: `shared.css`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Per-page audit — every `var(--token)` used on any served page is now defined in either `shared.css` or that page's own `<style>`; `--bg-light` was the last global gap. Aliased rather than hard-coded so it tracks `--bg-alt` if the light grey ever changes. No sync needed — `shared.css` is linked, not injected. NOTE: two orphan fragment files under `_components/` (`exchange-section.html`, `reel-section.html`) still reference an older token vocabulary (`--ink`, `--display`, etc.), but they are not served — `machine-showcase/index.html` carries its own adapted inline copy — so they are out of scope and left untouched.
- Git: `claude/fix-bg-light-token`; not yet committed.
- Remote/deploy: PR pending.
- Follow-up: Only remaining open item — legacy S/P/X labels in `applications/` and the automation pages need confirmed power ranges (blocked on the owner).

### 2026-07-22 — Claude — Fix ProCut lead source label

- Scope: The ProCut quote form submitted `source: 's-series-page'`, a leftover from the S-Series→ProCut rename, so ProCut leads were mislabelled in the CRM. Changed to `pro-cut-series-page`, matching the sibling convention (`power-cut-series-page`, `ultra-cut-series-page`). One line in `machines/fiber-laser-sheet-cutting/pro-cut-series/index.html`.
- Files: `machines/fiber-laser-sheet-cutting/pro-cut-series/index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Table routing unchanged — `submit-form.js` routes by substring, and both the old and new value fall to the default `Wavlon_Quote_Requests` (neither is `contact-page` nor contains financing/parts/brochure/chat). The form's `machine_interest` field already sent "ProCut", so leads were always identifiable by machine; only the `source` tag was wrong. Site-wide grep confirms no `s-series-page` references remain. No sync needed (page-body edit, not a partial).
- Git: `claude/fix-procut-source`; not yet committed.
- Remote/deploy: PR pending.
- **CRM note:** existing rows already stored with `source = 's-series-page'` are historical ProCut leads. From this deploy forward new ProCut leads carry `pro-cut-series-page`, so any saved report/filter keyed on `s-series-page` should be updated to include or migrate to the new value.
- Follow-up: Remaining open items — legacy S/P/X labels in `applications/`/automation need confirmed power ranges; `--bg-light` undefined in `shared.css`.

### 2026-07-22 — Claude — Resources center + nav discoverability

- Scope: The content guides existed but were undiscoverable — no nav entry, only a footer link. (1) New `/resources/` hub page: a featured buyer's-guide card plus a card grid linking all four guides (Canada pillar, sheet, tube, welding), financing, service, and parts, with `ItemList` schema. (2) Added a **Resources** dropdown to the desktop header between Financing and Support, cloning the existing `nav-supp-drop`/`supp-panel` pattern (pure CSS hover — no JS or CSS changes needed), linking Resources Center + Buyer's Guide. (3) Added a matching **Resources** section to the mobile drawer (`mobile-nav-btn`/`mobile-sub` pattern) with all five guide links. (4) Repointed the footer Company-column link from the single buyer's guide to the Resources Center. Added `/resources/` to `sitemap.xml` and `llms.txt`.
- Files: `resources/index.html` (new); `_partials/header.html`; `_partials/footer.html`; `sitemap.xml`; `llms.txt`; all pages refreshed by `npm run sync`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Sitemap 37 URLs, all resolve. Resources page JSON-LD parses (`BreadcrumbList` + `ItemList`); all 10 internal links resolve. Nav dropdown reuses the byte-identical class scaffolding as the working Support dropdown, so hover behaviour is inherited — no new CSS. `npm run sync` clean at 37/37; Resources nav item confirmed on all 38 pages, footer link on all 38. Resources page body rendered and confirmed (featured card + three guide sections). NOTE: the header dropdown's hover state could not be visually exercised — the harness's file:// preview does not expose a live DOM (read_page/screenshot return empty), and the launch.json dev server serves the wrong directory. Visual confirmation of the dropdown deferred to live deploy.
- Git: `claude/resources-center`; not yet committed.
- Remote/deploy: PR pending.
- Follow-up: Unchanged — legacy S/P/X labels need power ranges; ProCut `source: 's-series-page'`; `--bg-light` undefined.

### 2026-07-22 — Claude — SEO content: sheet cutting hub guide

- Scope: Content phase, sheet category. Unlike the welding and tube hubs (which were thin), the sheet hub was already 719 words of product/comparison/material content — so this adds the *informational* layer it lacked, targeting "laser cutter metal sheet" (SD 21, 170/mo CA) and "fiber laser sheet cutting". New guide section between the "Why Wavlon" strip and the CTA (719 → 1,326 words): how fiber sheet cutting works, an assist-gas table (oxygen/nitrogen/compressed air — the page's biggest knowledge gap), bed formats decoded (3015 = 3,000×1,500mm etc., which the page used but never defined), and choosing power vs enclosure mapped to the three series. Added three-Product `ItemList` JSON-LD, a full OG set (the hub had none), and the guide to `llms.txt`.
- Files: `machines/fiber-laser-sheet-cutting/index.html`; `llms.txt`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Machine specs (power ranges, 35/40mm mild steel, bed formats, MAX/FSCUT/Cypcut, 100–120 m/min) traced to the hub's own comparison table and the three product pages. Assist-gas behaviour and bed-code decoding are standard fiber-laser process facts, not company claims — written as general education. Company claims from `service/` and `financing/`. All three schema images (`procut-hero.png`, `wlf-shop-floor.png`, `ultracut-shop-floor.jpg`) confirmed present. Both JSON-LD blocks parse (`BreadcrumbList`, `ItemList` of three Products). All 7 internal links resolve. Every new CSS token defined in `shared.css`. `npm run sync` clean at 36/36. Rendered; heading order and assist-gas table confirmed, section alternation correct.
- Git: `claude/seo-sheet-guide`; not yet committed.
- Remote/deploy: PR pending.
- Follow-up: Content phase now covers all three cutting categories + welding + the Canada pillar. Same open items: legacy S/P/X labels need confirmed power ranges; ProCut `source: 's-series-page'`; `--bg-light` undefined in `shared.css`.

### 2026-07-22 — Claude — SEO content: tube cutting hub guide

- Scope: Content-phase follow-up. Expanded the tube cutting hub `/machines/fiber-laser-tube-cutting/` from ~230 to 968 words of `<main>` targeting "fiber laser tube cutting" (SD 5, 110/mo — low-difficulty quick win, and the hub was already rebuilt). Added a guide section below the existing lineup: how tube cutting works, a tube-laser-vs-saw-and-drill comparison table, what profiles it cuts, sizing by diameter/length/power (in that priority order), a load-weight callout, why the third chuck matters, a Double-vs-Triple comparison table, and Canadian buying notes. Added two-Product `ItemList` JSON-LD and the guide to `llms.txt`. Title/description/OG were already correct from the T-Series PR — left as-is.
- Files: `machines/fiber-laser-tube-cutting/index.html`; `llms.txt`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Every spec traced to the Double Chuck / Triple Chuck spec tables — diameters (360/680mm), square (360/570mm), bed lengths (6,000/12,000mm), loads (250/1,500kg), power (1.5–12 / 6–30kW), accuracy (±0.05mm), model names — no invented figures. Company claims taken from `service/` and `financing/`. Both JSON-LD blocks parse (`BreadcrumbList`, `ItemList` of two Products). All 6 internal links resolve. `npm run sync` clean at 36/36. Page rendered; heading hierarchy and both comparison tables confirmed.
- Git: `claude/seo-tube-guide`; not yet committed.
- Remote/deploy: PR pending.
- Follow-up: Same open items — legacy S/P/X labels need confirmed power ranges; ProCut `source: 's-series-page'`; `--bg-light` undefined in `shared.css`.

### 2026-07-22 — Claude — SEO content phase: Canadian buyer's guide + welding hub expansion

- Scope: First content-phase work after the technical sprint. (1) **New pillar page** `/fiber-laser-cutting-canada/` (1,212 words) targeting "fiber laser cutter Canada" / "laser cutter metal sheet" — a buyer's guide covering power selection, sheet vs tube, Canadian-specific concerns (600V three-phase pre-configuration, CAD financing and exchange-rate exposure, who performs service), the full range as a comparison table, financing, and what support should include. Deep-links every product page, both category hubs, `/applications/`, `/financing/`, `/service/`, and `/contact/#quote`. (2) **Welding hub expanded** from 2,846 to ~13,000 bytes of `<main>` (714 words) targeting "laser welding machine" (SD 44, 1,300/mo — the highest-volume term on the list); the page previously held one paragraph and one product card. Added what laser welding is, a MIG/TIG comparison table, materials and thickness, why air-cooled matters, applications, and Canadian buying notes; retitled to lead with "Laser Welding Machines" and given a full OG set plus `Product` schema. (3) Added the pillar page to `sitemap.xml`, `llms.txt`, and the shared footer (site-wide internal link). (4) Fixed the stale series names in the `about/` positioning paragraph — naming only, no power figures involved.
- Files: `fiber-laser-cutting-canada/index.html` (new); `machines/fiber-laser-welding/index.html`; `about/index.html`; `_partials/footer.html`; `sitemap.xml`; `llms.txt`; plus all pages refreshed by `npm run sync`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Every spec claim traced to the W-Series spec table or an existing product page — no invented figures. Company claims (2-year warranty, on-site installation, included training, remote diagnostics, 600V pre-configuration, 24–84 month terms, $0 down, 48h approval, 90-day deferred) all taken verbatim from `service/` and `financing/`. Sitemap parses; 36 URLs, no duplicates, all resolve. Both new JSON-LD blocks parse as valid JSON (`BreadcrumbList` + `ItemList`, `BreadcrumbList` + `Product`). All 14 internal links on the pillar page resolve to real files. Every CSS custom property used in the new styles is defined in `shared.css`. `npm run sync` clean at 36 headers and 36 footers. Both pages rendered and confirmed for heading hierarchy, tables, and copy.
- Git: `claude/seo-content-phase`; not yet committed.
- Remote/deploy: PR pending.
- Follow-up: `--bg-light` is referenced on 7 pages but never defined in `shared.css`, so those backgrounds silently fall back to transparent — pre-existing, worth a separate fix. Remaining legacy S/P/X labels in `applications/`, `industries/`, and the automation pages still need confirmed power ranges. ProCut still submits `source: 's-series-page'`.

### 2026-07-21 — Claude — Retire T-Series, rebuild tube hubs, sitemap coverage

- Scope: (1) **T-Series retired** — the page was a full 37KB live product page, self-canonical and linked site-wide, selling a machine no longer offered. Converted to a redirect stub (meta-refresh + JS + canonical) pointing at `/machines/fiber-laser-tube-cutting/`, matching the pattern already used for S/P/X-Series. (2) **Both tube hubs had zero Double Chuck / Triple Chuck body content** — every such link came from the shared header/footer, while `<main>` sold only T-Series. Rewrote the tube category page lineup with two real series cards and rewrote the machines hub tube section with two real product cards, all specs taken from the product pages' own spec tables (no invented figures). (3) Fixed the tube category page's own `<title>`/`<meta description>` which still read "T-Series", and added OG tags. (4) Removed T-Series from `llms.txt`, the root `header.html`/`footer.html` reference copies, three `technologies/laser-heads` CTAs, and the `/parts/` order-form machine dropdown. (5) **Fixed a latent sync bug**: four pages had `</footer>` but no `<!-- FOOTER -->` marker, so `build.js` silently skipped them and their footers could never sync — they were still serving a stale 4-item machine list. Added markers and re-synced. (6) **Sitemap rebuilt** — was missing 11 real self-canonical pages (`/technologies/` hub, 7 laser-head sub-pages, 3 legal pages); added `lastmod` to all 35 entries. (7) `machines/index.html` laser-head CTA pointed at the `/machines/laser-head/` redirect stub; repointed to `/technologies/laser-heads/`.
- Files: `machines/fiber-laser-tube-cutting/t-series/index.html`; `machines/fiber-laser-tube-cutting/index.html`; `machines/index.html`; `parts/index.html`; `technologies/laser-heads/index.html`; `technologies/laser-heads/controllers/tube/index.html`; `technologies/laser-heads/tube-cutting-heads/index.html`; `header.html`; `footer.html`; `llms.txt`; `sitemap.xml`; plus all pages refreshed by `npm run sync`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Sitemap parses as valid XML — 35 URLs, no duplicates, every `<loc>` resolves to a file on disk, every one is self-canonical, none is a redirect stub; a reverse check confirms no self-canonical page on disk is missing from the sitemap. Site-wide grep confirms zero remaining references to `tube-cutting/t-series` outside the stub itself, and zero links to any legacy `s/p/x-series` stub. `npm run sync` completes clean, verifying 35 shared headers. Rendered the rebuilt tube hub, machines hub, and parts form and confirmed correct copy, specs, and dropdown options.
- Git: `claude/seo-sitemap-tseries`; not yet committed.
- Remote/deploy: PR pending.
- Follow-up: Stale S/P/X/T-Series product names remain in body copy on `about/`, `applications/` (~17, incl. a material capability table with S/P/X columns), `machines/fiber-laser-automation/` and `tower-system/` (3 comparison cards + meta description), `industries/`, `parts/` (2 part descriptions), and `technologies/laser-heads/*`. Link targets are already correct — only labels are stale — but the old power ranges (S 1–6kW, P 6–20kW, X 20–30kW+) do not map onto ProCut/PowerCut/UltraCut (3–12 / 3–12 / 3–20kW+), so the comparison tables need confirmed figures before rewriting. Note `BLT T-Series` on the laser-head pages is a genuine BOCI head name and must be kept.

### 2026-07-21 — Claude — SEO OG tags + internal cross-links (tube cutting)

- Scope: Technical SEO sprint items 2 & 3 — (1) Fixed `og:image` on homepage (was `favicon-192.png` 192×192; now `tubecut-double-chuck-hero.png` 1672×941, proper social preview); added `og:title`, `og:image`, `og:url` to Triple Chuck, ProCut Series, and Air-Cooled W-Series pages which were missing social preview images; (2) Added "Also Consider" cross-link cards between the two tube cutting product pages so Google can discover the full series and users are nudged to the alternative.
- Files: `index.html`; `machines/fiber-laser-tube-cutting/double-chuck/index.html`; `machines/fiber-laser-tube-cutting/triple-chuck/index.html`; `machines/fiber-laser-sheet-cutting/pro-cut-series/index.html`; `machines/fiber-laser-welding/air-cooled-series/index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: OG image URLs verified against known asset filenames; cross-link card markup matches existing brand tokens (`--blue`, `--border`, `--text`, `--text2`); no external requests introduced.
- Git: `claude/seo-og-links`; not yet committed.
- Remote/deploy: PR pending.
- Follow-up: Sitemap.xml review (remaining technical item); content phase — "fiber laser cutter Canada" pillar page; W-Series content for "laser welding machine" (SD 44, vol 1,300/mo).

### 2026-07-21 — Claude — SEO technical: llms.txt, T-Series schema, title tag optimisation

- Scope: Technical SEO sprint — (1) Created `/llms.txt` at repo root for AI search crawlers (ChatGPT, Perplexity, Bing Copilot, Googlebot); (2) Added Product + BreadcrumbList JSON-LD schema to `machines/fiber-laser-tube-cutting/t-series/index.html` — the only machine page missing structured data; (3) Shortened and keyword-optimised `<title>` tags on all 7 key machine pages to under 65 characters, eliminating SERP truncation on Double Chuck (82→62 chars) and Triple Chuck (91→62 chars), and naturalising "Fiber Laser Cutter" and "Fiber Laser Tube Cutter" as keyword variants across the series.
- Files: `llms.txt` (new); `machines/fiber-laser-tube-cutting/t-series/index.html`; `machines/fiber-laser-sheet-cutting/pro-cut-series/index.html`; `machines/fiber-laser-sheet-cutting/power-cut-series/index.html`; `machines/fiber-laser-sheet-cutting/ultra-cut-series/index.html`; `machines/fiber-laser-tube-cutting/double-chuck/index.html`; `machines/fiber-laser-tube-cutting/triple-chuck/index.html`; `machines/fiber-laser-welding/air-cooled-series/index.html`; `CHANGELOG.md`; `HANDOFF.md`.
- Validation: Schema JSON-LD verified manually against double-chuck template; title lengths measured (<65 chars all); `llms.txt` follows llms.txt spec with product, technology, and company sections.
- Git: `claude/seo-technical`; commit `1d48cda`.
- Remote/deploy: Branch pushed; PR #10 open at `https://github.com/KartarC/wavlon-lasers-website/pull/10`.
- Follow-up: Content SEO phase — write a "fiber laser cutter Canada" pillar page, optimize ProCut/PowerCut meta descriptions with "laser cutter metal sheet" keyword, build internal link structure from homepage to machine pages.

### 2026-07-20 18:00 EDT — Codex — Publish Triple Chuck gallery to production

- Scope: Merged the reviewed Triple Chuck image update through PR #8 and verified its Vercel production deployment and live website output.
- Files: No product files changed during this deployment-record step; `CHANGELOG.md` and `HANDOFF.md` record the final production state.
- Validation: Production deployment `dpl_AEU7DSiHmKF8gmVvgsrMKTbNp9yt` reached `Ready` and is aliased to `https://wavlonlasers.com`. Live homepage and Triple Chuck page both returned `200`; the homepage references view 01, the Triple Chuck page references the shared menu asset and all five gallery views with its controller, and the live PNG returned `200` as `image/png` (598,799 bytes).
- Git: PR #8 squash-merged to `main` as `e0fedf9`.
- Remote/deploy: Live at `https://wavlonlasers.com`; production deployment `https://wavlon-lasers-website-8qwl19kfl-infinara.vercel.app`.
- Follow-up: None.

### 2026-07-20 18:00 EDT — Codex — Rebrand Triple Chuck image set and add gallery

- Scope: AI-edited all five supplied Triple Chuck manufacturer renders to a white Wavlon-branded finish, removed manufacturer text and logos, converted their backgrounds to transparency, placed the transparent product view on the homepage and shared mega menu, and added a responsive selectable five-view gallery to the Triple Chuck page.
- Files: `assets/tubecut-triple-chuck-view-01.png` through `assets/tubecut-triple-chuck-view-05.png`; `index.html`; `machines/fiber-laser-tube-cutting/triple-chuck/index.html`; `_partials/header.html`; and the 36 generated inline header copies refreshed by `npm.cmd run sync`.
- Validation: Visually reviewed all five generated renders; confirmed each is a 1672×941 PNG with alpha transparency; confirmed all five gallery references plus the gallery controller; ran `npm.cmd run sync`, which refreshed and verified 36 shared headers; ran `git diff --check`.
- Git: `codex/tubecut-triple-chuck-gallery`; committed with this collaboration record (`Add Triple Chuck image gallery`).
- Remote/deploy: Pushed to GitHub and opened draft PR #8. Vercel preview deployment `https://wavlon-lasers-website-hvojptad7-infinara.vercel.app` is `Ready`; its public URL is protected by the team Vercel sign-in.
- Follow-up: Mark PR #8 ready, merge after review, and verify the production deployment.

## Entry template

### YYYY-MM-DD HH:MM TZ — Author — Short title

- Scope: What changed and why.
- Files: Explicit paths changed.
- Validation: Checks run and results.
- Git: Branch and commit, or `not committed`.
- Remote/deploy: Push, pull request, and Vercel state, or `not performed`.
- Follow-up: Remaining action or `none`.

### 2026-07-20 17:14 EDT — Codex — Enforce identical mega menu across pages

- Scope: Diagnosed the reported navigation drift as a risk from independently embedded page headers. Added a shared-header verification guard to the site sync so every rendered header must exactly match the homepage/shared source and an unmarked or stale header fails the build instead of shipping a different mega menu.
- Files: `build.js`; this production-record update also changes `CHANGELOG.md` and `HANDOFF.md`.
- Validation: `npm.cmd run sync` refreshed and verified 36 shared headers; static comparison found zero header differences; live comparison confirmed identical header markup on the homepage, Machines, Double Chuck, About, Service, and Technologies pages; Vercel production deployment `https://wavlon-lasers-website-ea6iwbels-infinara.vercel.app` reached `Ready`.
- Git: PR #6 squash-merged to `main` as `e3868f1`; this production-record branch is `codex/mega-menu-production-log`.
- Remote/deploy: Live at `https://wavlonlasers.com`.
- Follow-up: None. Future header drift will stop the sync with a clear error.

### 2026-07-20 15:10 EDT — Codex — Publish Double Chuck gallery to production

- Scope: Merged the reviewed Double Chuck gallery update through PR #4 and verified the resulting Vercel production deployment and live website output.
- Files: No product files changed during this deployment step; `CHANGELOG.md` and `HANDOFF.md` record the final production state.
- Validation: Production deployment `dpl_FpNhsBznQJDCtawzyyH2uUKq6srH` reached `Ready`; `https://wavlonlasers.com` returned `200` and referenced `/assets/tubecut-double-chuck-view-07.png`; the live Double Chuck page returned `200`, contained the gallery controller, referenced all seven unique gallery assets, and used the transparent image in the mega menu; the live PNG returned `200` as `image/png` with 761,289 bytes.
- Git: PR #4 squash-merged to `main` as `9b9b9af`; this production-record branch is `codex/tubecut-double-chuck-production-log-2`.
- Remote/deploy: Live at `https://wavlonlasers.com`; production deployment `https://wavlon-lasers-website-c15ggwyg2-infinara.vercel.app`.
- Follow-up: Begin Triple Chuck imagery only after the user supplies its source pictures; revise Double Chuck renders only if the user requests visual adjustments.

### 2026-07-20 15:06 EDT — Codex — Rebrand Double Chuck image set and add gallery

- Scope: AI-edited all seven supplied Double Chuck manufacturer renders to a white Wavlon-branded finish, removed T5/TS/LD/Chinese manufacturer markings, converted the backgrounds to transparency, placed a transparent product view on the homepage and shared mega menu, and added a responsive seven-view gallery to the Double Chuck page. Repaired stale shared header/footer product links and made the sync script consume existing cookie-consent tags so repeated syncs remain idempotent.
- Files: `assets/tubecut-double-chuck-view-01.png` through `assets/tubecut-double-chuck-view-07.png`; `index.html`; `machines/fiber-laser-tube-cutting/double-chuck/index.html`; `_partials/header.html`; `_partials/footer.html`; `build.js`; and the 36 generated inline header/footer copies refreshed by `npm run sync`.
- Validation: Visually reviewed all seven generated renders; confirmed each output is a 1672×941 RGBA PNG with a transparent corner; confirmed seven unique gallery asset references; ran `npm.cmd run sync`; confirmed no HTML page has duplicate cookie-consent script references; ran `git diff --check`; Vercel preview deployment `dpl_4VnWSbb9KvHCic5NNAJC8qMyr4nB` reached `Ready`.
- Git: `codex/tubecut-double-chuck-gallery`; product commit `5e93c19`; this collaboration-record commit follows.
- Remote/deploy: Branch pushed to GitHub; draft PR #4 open at `https://github.com/KartarC/wavlon-lasers-website/pull/4`; Ready preview at `https://wavlon-lasers-website-9l9iecph7-infinara.vercel.app`. Production `main` is unchanged.
- Follow-up: Review the preview and merge PR #4 when approved; merging to `main` will trigger the production Vercel deployment.

## 2026-07-20 14:33 EDT — Codex — Publish Double Chuck image to production

- Scope: Investigated the old homepage image reported by the user. Confirmed production was still serving the placeholder because PR #2 had not been merged, then merged the approved Double Chuck image update into `main`.
- Files: No product files changed during this deployment step; `CHANGELOG.md` and `HANDOFF.md` record the verified production state.
- Validation: Vercel production deployment `dpl_DHuzNyadjNqkE9tAFUbEVodHzPPo` reached `Ready`; live homepage HTML references `/assets/tubecut-double-chuck-hero.png`; the live asset returned `200 OK`.
- Git: PR #2 squash-merged to `main` as `17e6ee1`.
- Remote/deploy: Live at `https://wavlonlasers.com`; production deployment `https://wavlon-lasers-website-oo7mqxb8d-infinara.vercel.app`.
- Follow-up: If a browser tab still shows the placeholder, refresh the page to replace its cached HTML.

## 2026-07-20 14:25 EDT — Codex — Add approved Double Chuck machine render

- Scope: Replaced the generic homepage image for TubeCut Double Chuck and added the supplied Wavlon-branded machine render to the dedicated Double Chuck hero. Added responsive hero layout and social-preview metadata. Triple Chuck was intentionally left unchanged until its source images arrive.
- Files: `assets/tubecut-double-chuck-hero.png`, `index.html`, `machines/fiber-laser-tube-cutting/double-chuck/index.html`, `CHANGELOG.md`, `HANDOFF.md`.
- Validation: Asset path and dimensions checked, responsive markup/CSS reviewed, image references verified, and Git diff checks run.
- Git: `codex/tubecut-double-chuck-images`; product update commit `4452d6c`, followed by this publishing-status update.
- Remote/deploy: Branch pushed and PR #2 merged; see the production entry above.
- Follow-up: Add and rebrand further manufacturer images when supplied; begin Triple Chuck only after the user provides its pictures.

## 2026-07-20 15:30 EDT — Claude — Document prior Claude product changes; update handoff

- Scope: Retrospective documentation of five Claude product changes that landed on `main` before the collaboration workflow existed. No code changed in this entry; changes were already pushed.
- Files: `CHANGELOG.md`, `HANDOFF.md` (documentation only).
- Validation: Verified commit SHAs and dates via `git log origin/main`. Confirmed all five commits are present on `origin/main` ahead of the Codex collaboration commits.
- Git: `codex/collaboration-workflow`; committed as documentation-only update.
- Remote/deploy: Pushed to `origin/codex/collaboration-workflow`. Production `main` unchanged.
- Follow-up: Review PR #1 to merge the collaboration files into `main` so the workflow applies going forward.

---

## 2026-07-09 12:42 EDT — Claude — Fix chat panel closing on FAQ chip click (8b39c2d)

- Scope: Clicking a FAQ quick-reply chip called `hideQR()` which removed the button from the DOM before the click event bubbled to the document-level close listener. `panel.contains(e.target)` returned `false` on the detached node, closing the whole widget. Added `e.stopPropagation()` to the chip click handler.
- Files: `assets/wavlon-chat.js` (line 368 — chip event listener).
- Validation: Browser preview — simulated chip click via `preview_eval`; confirmed `panelOpen:true`, `qrHidden:true`, `userMsgCount:1` after click.
- Git: `main`; commit `8b39c2d`.
- Remote/deploy: Pushed to `origin/main`; Vercel auto-deployed to production `wavlonlasers.com`.
- Follow-up: None.

## 2026-07-02 01:22 EDT — Claude — Redesign chat widget to Intercom-style layout (3818de0)

- Scope: Full visual overhaul of `assets/wavlon-chat.js`. Replaced single-screen chat with a two-panel widget: home panel (blue gradient header, WL/AI/CA team avatars, card links for quote/financing/machines, Home+Messages nav bar) → chat panel (back button, Wavlon AI branding, "Sales team can also help" subtitle, bot message meta with green dot, five FAQ quick-reply chips fixed above the input). Converted `sendMessage` to `async/await`.
- Files: `assets/wavlon-chat.js` (complete rewrite, 363 insertions / 311 deletions).
- Validation: Browser preview — panel dimensions, gradient header, home/chat navigation, greeting message, chip count, and header copy all confirmed via `preview_eval`.
- Git: `main`; commit `3818de0`.
- Remote/deploy: Pushed to `origin/main`; Vercel auto-deployed to production.
- Follow-up: FAQ chip close-panel bug discovered and fixed in `8b39c2d`.

## 2026-06-24 16:47 EDT — Claude — UltraCut spec table WUC badge (81aaaef)

- Scope: Added a `WUC (UltraCut)` badge above each power-column header in both spec tables (3015 and 4020 frames) on the UltraCut Series page. New CSS class `.wuc-th-label` — dark blue pill, 9 px caps, `width:fit-content`.
- Files: `machines/fiber-laser-sheet-cutting/ultra-cut-series/index.html`.
- Validation: Reviewed spec table HTML structure; badge rendered correctly in both `<thead>` rows.
- Git: `main`; commit `81aaaef`.
- Remote/deploy: Pushed to `origin/main`; Vercel auto-deployed to production.
- Follow-up: None.

## 2026-06-22 15:47 EDT — Claude — Sitemap update (ff03eb5)

- Scope: Added `/machines/fiber-laser-tube-cutting/double-chuck/` and `/machines/fiber-laser-tube-cutting/triple-chuck/` (priority 0.8) and three `/technologies/laser-heads/` URLs. Removed stale `/machines/laser-head/` URLs that no longer exist as pages.
- Files: `sitemap.xml`.
- Validation: Cross-checked against actual directory structure.
- Git: `main`; commit `ff03eb5`.
- Remote/deploy: Pushed to `origin/main`; Vercel auto-deployed to production.
- Follow-up: Submit sitemap in Google Search Console manually.

## 2026-06-16 18:44 EDT — Claude — Remove street address; add FAQ chips and CTA buttons to chat (0d20ccb)

- Scope: (1) Removed "5250 Solar Dr #32, Mississauga" from JSON-LD Organization schema in `index.html` and from the AI system prompt in `api/chat.js`; replaced with "Toronto, ON". (2) Added five FAQ quick-reply chips to the chat widget (appearing after the greeting) and a `[CTA: Label](/path/)` markdown format parsed by `fmt()` into blue CTA buttons. Updated `WAVLON_SYSTEM_PROMPT` with TubeCut Double/Triple Chuck specs and a list of available CTA links.
- Files: `index.html`, `api/chat.js`, `assets/wavlon-chat.js`.
- Validation: Grepped for "5250 Solar" and "Mississauga" — zero hits. Chat FAQ chips and CTA button rendering confirmed in browser.
- Git: `main`; commit `0d20ccb`.
- Remote/deploy: Pushed to `origin/main`; Vercel auto-deployed to production.
- Follow-up: Chat widget visual redesign (completed in `3818de0`).

---

## 2026-07-20 14:13 EDT — Codex — Publish collaboration workflow

- Scope: Published the collaboration-only branch and verified its Git-integrated Vercel preview.
- Files: `AGENTS.md`, `CHANGELOG.md`, `HANDOFF.md`, `CLAUDE.md`.
- Validation: Staged-scope review, Git diff checks, Vercel deployment inspection, and HTTP header check.
- Git: Setup commit `4e56308` on `codex/collaboration-workflow`; publishing-status commit follows on the same branch.
- Remote/deploy: Branch pushed to GitHub; draft PR #1 opened. Vercel preview is `Ready` at branch alias `https://wavlon-lasers-website-git-codex-collaboration-workflow-infinara.vercel.app`. Preview access is protected by Vercel SSO. Production was not changed.
- Follow-up: Review the draft PR and merge it when approved; the merge to `main` is expected to trigger the production deployment.

## 2026-07-20 14:07 EDT — Codex — Establish shared collaboration workflow

- Scope: Added shared instructions, an append-only collaboration log, and a current-state handoff. Replaced the unsafe automatic direct-to-main rule in `CLAUDE.md` with the shared branch and review workflow.
- Files: `AGENTS.md`, `CHANGELOG.md`, `HANDOFF.md`, `CLAUDE.md`.
- Validation: Markdown review, `git diff --check`, working-tree scope check.
- Git: `codex/collaboration-workflow`; included in the collaboration workflow setup commit.
- Remote/deploy: See the publishing entry above.
- Follow-up: See the publishing entry above.

## Observed baseline

- Local `main` was fast-forwarded from `f2aad8c` to GitHub `origin/main` at `75f6a0c` before collaboration files were created.
- The 64 remote commits were authored under the `KartarC` Git identity and include substantial site, navigation, API, catalog, legal-page, and quotation-template work through 2026-07-09.
- GitHub also contains `claude/bochu-laser-head-section-AQ4M5` at `04547c9`, authored by Claude on 2026-05-30.
- `assets/powercut-guide/` was already untracked and was deliberately left untouched.

### 2026-08-20 14:14 EDT — Codex — Build laser-source knowledge hub and comparison system

- Scope: Researched the official MAX Photonics Elite Series and IPG Photonics industrial CW catalogs; normalized 40 model/power variants; added manufacturer images and logos with user-confirmed republication permission; built a customer-facing laser-source hub, MAX and IPG brand pages, 15 MAX model pages, and a manual comparison tool for up to four sources. Added exact model-level certification/warranty language, configuration guardrails, and the approved “MAX Photonics Service Center at Rise Tek Machinery” service section with the Rise Tek logo.
- Files: New laser-source content under technologies/laser-sources/; shared styles/scripts in assets/laser-sources.css and assets/laser-source-compare.js; catalog and provenance in assets/data/; optimized manufacturer media in assets/laser-sources/; reproducible research/page/database tools in tools/laser-sources/; Supabase migration in supabase/migrations/20260820180000_laser_source_catalog.sql; audit workbook in documentation/laser-sources/laser-source-catalog.xlsx; shared navigation/footer sources and 56 synced inline copies; technologies/index.html; homepage laser-options link; sitemap.xml; llms.txt; CHANGELOG.md; and HANDOFF.md.
- Validation: Verified 2 brands, 5 series and 40 variants (15 MAX / 25 IPG); all 40 local product-image paths resolve; all 19 new routes, JSON, JavaScript and representative media returned HTTP 200 locally; all root-absolute references on the new pages resolve; all page titles are under 65 characters; BreadcrumbList schema and shared header/footer markers exist on every new page; sitemap XML parses with 19 laser-source URLs; npm.cmd run sync verified 56 shared headers and footers; JavaScript syntax checks and git diff --check passed. The audit workbook passed formula-error scanning and visual review across all five sheets.
- Database: Applied the laser_source_catalog migration to Supabase project wavlon-autonomous (emdgtyaggcbqaxsdrsaa). Confirmed 2 brand rows, 5 series rows, 40 model rows, RLS on all three tables, three public read policies, and SELECT-only grants for anon/authenticated. Security advisor returned no findings for the new tables; fresh indexes are currently flagged only as unused informational notices.
- Git: codex/laser-source-hub; not yet committed in this entry.
- Remote/deploy: GitHub push, pull request and Vercel deployment pending.
- Follow-up: Commit the reviewed scope, push the feature branch, merge through a pull request, verify the Vercel production deployment, then append the production record.

### 2026-08-20 14:25 EDT — Codex — Publish laser-source hub to production

- Scope: Published the reviewed laser-source hub, brand/model pages, comparison tool, shared navigation updates, static catalog, Supabase migration, media library, and audit workbook.
- Files: Production scope is the complete Build laser-source knowledge hub change recorded above. This entry updates CHANGELOG.md and HANDOFF.md with the final GitHub/Vercel state.
- Validation: GitHub/Vercel checks passed; Vercel production deployment dpl_9DwxdKv5edNsfrwU57g5KTRfpJek reached READY; the public hub and comparison routes returned HTTP 200; the public JSON catalog returned 40 models as application/json; the homepage contains the laser-source hub link; the hub contains both brands and the approved Rise Tek service statement; Vercel reported no runtime errors in the post-deploy scan.
- Git: Squash-merged pull request #39 to main as d8ffb076bff4e1bb84556b2083df79e517a09481.
- Remote/deploy: Live at https://wavlonlasers.com/technologies/laser-sources/; comparison tool at https://wavlonlasers.com/technologies/laser-sources/compare/.
- Follow-up: Product content is live. For future catalog changes, refresh from official sources, preserve model-level certification wording, regenerate the static snapshot/pages/migration, run the shared-content sync, and repeat the validation checklist.

### 2026-08-20 15:18 EDT — Codex — Add Precitec laser-head catalog and product pages

- Scope: Expanded the laser-head hub from a BOCI-only presentation into a two-brand BOCI and Precitec selection experience. Added Precitec brand content plus dedicated ProCutter Thunder and ProCutter 2.0 pages, customer-facing specifications, application guidance, integration notes, structured data, and complete official product-image galleries. Updated the shared desktop mega menu, mobile navigation, footer, Technologies hub, sitemap, and llms.txt.
- Files: New Precitec routes under `technologies/laser-heads/precitec/`; redesigned `technologies/laser-heads/index.html`; new `assets/laser-heads.css`; official optimized media under `assets/laser-heads/precitec/`; normalized catalog/provenance in `assets/data/laser-heads.json` and `assets/data/precitec-source-manifest.json`; reproducible tools under `tools/laser-heads/`; shared navigation/footer sources and 59 synced inline copies; `technologies/index.html`; `sitemap.xml`; `llms.txt`; `CHANGELOG.md`; and `HANDOFF.md`.
- Validation: Verified all four laser-head routes, both JSON files, and representative WebP assets return HTTP 200 locally; every root-absolute reference resolves; JSON-LD parses; sitemap XML includes all three new Precitec URLs; the Precitec logo contains no executable SVG content; all 16 downloaded raster assets were converted to WebP; `npm.cmd run sync` verified 59 shared headers and 59 shared footers; script syntax checks and `git diff --check` passed.
- Git: `codex/precitec-laser-heads`; commit, push, pull request, and deployment pending in this entry.
- Remote/deploy: Pending GitHub review and the Git-integrated Vercel deployment.
- Follow-up: Publish the reviewed branch, verify the Vercel preview and production routes, then update this record with the final commit and deployment state.
### 2026-08-20 15:24 EDT — Codex — Publish Precitec laser-head catalog to production

- Scope: Published the reviewed BOCI/Precitec laser-head hub, Precitec brand page, ProCutter Thunder and ProCutter 2.0 product pages, official media library, shared navigation updates, catalog data, and repeatable build tooling.
- Files: Production scope is the complete Precitec laser-head change recorded above. This entry and `HANDOFF.md` record the final GitHub/Vercel state for Claude.
- Validation: GitHub and Vercel checks passed; Vercel production deployment `dpl_8brMBybn7HxG9GVkj4B7TQXcgq1g` reached READY; all four live laser-head routes, the public JSON catalog, and representative WebP media returned HTTP 200; both product pages contain their expected product names; the homepage contains the new Precitec navigation path; and Vercel reported no runtime errors in the post-deploy 15-minute scan.
- Git: Pull request #40 was squash-merged to `main` as `515c5474cf10f9987b81ee72a2cdbce722df66e3`.
- Remote/deploy: Live at `https://wavlonlasers.com/technologies/laser-heads/`, with Precitec at `/technologies/laser-heads/precitec/` and dedicated Thunder and ProCutter 2.0 routes.
- Follow-up: The product content is live. Future edits must preserve official-source specifications, refresh the provenance manifest, regenerate pages, sync shared navigation, and repeat the validation checklist.
### 2026-08-20 17:36 EDT — Codex — Refresh Technologies visuals and laser-head presentation

- Scope: Rebuilt the Technologies “Four Pillars” grid to fix the browser-created card split caused by nested links; added official Yaskawa America and TEYU S&A branding; redesigned the laser-head hub hero around a generated industrial studio background with real BOCI BLT and Precitec ProCutter 2.0 product cutouts; enlarged BOCI and Precitec visuals across the hub and product presentation; created transparent ProCutter Thunder, ProCutter 2.0, and BOCI assets; replaced visible emoji/symbol icons in chat, contact, financing, and shared navigation with accessible inline SVG icons.
- Files: `technologies/index.html`; laser-head hub/Precitec routes under `technologies/laser-heads/`; `assets/laser-heads.css`; new visual assets under `assets/laser-heads/` and `assets/technology-partners/`; `assets/wavlon-chat.js`; `contact/index.html`; `financing/index.html`; `_partials/header.html` plus 59 synchronized header copies; `header.html`; `assets/data/laser-heads.json`; `tools/laser-heads/build-precitec-pages.mjs`; `CHANGELOG.md`; and `HANDOFF.md`.
- Visual sources: Official Yaskawa America logo from `https://www.yaskawa.com/`; official TEYU S&A logo from `https://www.teyuchiller.com/`; existing manufacturer-sourced BOCI and Precitec product imagery. Generated background saved as `assets/laser-heads/laser-head-hero-studio-v2.webp` using built-in image generation with a product-free premium navy/graphite industrial studio prompt so real product cutouts remain accurate.
- Validation: Generator completed; `npm.cmd run sync` verified 59 shared headers and footers; seven updated pages passed HTML structure and nested-anchor checks; every local route and asset reference on those pages resolves; all three product cutouts have alpha transparency; Unicode emoji audit returned zero customer-facing emoji-presentation code points; `git diff --check` passed apart from repository line-ending notices.
- Git: `codex/technology-visual-refresh`; commit, pull request, and deployment pending in this entry.
- Remote/deploy: Pending GitHub review and Git-integrated Vercel deployment.
- Follow-up: Publish the reviewed branch, verify the preview and production routes, then update this record and `HANDOFF.md` with the final commit and deployment state.

### 2026-08-26 13:29 EDT — Codex — Remove homepage laser-head showcase

- Scope: Removed the standalone BOCI BLT310 laser-head showcase from the homepage, including its four-step pinned presentation and side-navigation marker. Removed the section's now-unused homepage CSS, JavaScript, parallax behavior, and initialization code. The shared Technologies navigation, optional-components card, and dedicated BOCI/Precitec laser-head pages remain unchanged and available.
- Files: `index.html`, `CHANGELOG.md`, and `HANDOFF.md`.
- Validation: Confirmed the homepage contains zero references to the removed section or its behavior; all three remaining inline scripts parse successfully; reviewed the focused diff; and `git diff --check` passed apart from the repository's existing line-ending notice.
- Git: `codex/remove-homepage-laser-head-section`; commit, pull request, and deployment pending in this entry.
- Remote/deploy: Pending GitHub review and Git-integrated Vercel deployment.
- Follow-up: Publish the focused branch, verify the homepage deployment, and record the final production state in the pull request.

### 2026-08-26 13:51 EDT — Codex — Separate ProCutter 2.0 hero layers

- Scope: Fixed the ProCutter 2.0 hero overlap by giving that tall portrait product image a model-specific containment layout, reserved bottom clearance, and a specification rail that sits below the visual instead of being pulled over it. Added smaller-screen sizing and spacing so the separation remains intact on mobile. ProCutter Thunder and other laser-head layouts are unchanged.
- Files: `assets/laser-heads.css`, `technologies/laser-heads/precitec/procutter-2-0/index.html`, `tools/laser-heads/build-precitec-pages.mjs`, `CHANGELOG.md`, and `HANDOFF.md`.
- Validation: Regenerated the Precitec pages from source; `npm.cmd run sync` verified 59 shared headers and footers with zero drift; the generator passed `node --check`; the rendered ProCutter 2.0 page contains the model-specific hero class; desktop and mobile rules both keep the specification rail at a positive separation; and `git diff --check` passed apart from repository line-ending notices.
- Git: `codex/fix-procutter-2-hero-overlap`; commit, pull request, and deployment pending in this entry.
- Remote/deploy: Pending GitHub review and Git-integrated Vercel deployment.
- Follow-up: Publish the focused branch, verify the public ProCutter 2.0 route, and record the final production state in the pull request.

### 2026-10-04 — Codex — Add UltraCut video and dual exchange table blog

- Scope: Added the supplied YouTube film z6HYC59Ine8 to the homepage, sheet-cutting hub, UltraCut page, machine showcase, and new workflow article. Added the Blog index, Dual Exchange Tables category, Resources promotion, shared desktop/mobile/footer discovery, sitemap entries, and llms links.
- Implementation: First-party image posters with click-to-load privacy-enhanced YouTube players, keyboard controls and direct YouTube fallbacks. Article includes a workflow comparison and explicitly illustrative timing example. Corrected an absolute downtime claim and pre-existing UltraCut specification/form overflow.
- Validation: YouTube oEmbed confirms the supplied title and Wavlon Lasers channel. SEO checker passes 57 sitemap routes. Browser checks at 1440px and 390px cover eight pages, video activation and no-JavaScript fallback; representative screenshots reviewed. Playback itself depends on YouTube availability. Shared sync verifies 62 headers/main landmarks/footers.
- Git: codex/ultracut-video-blog based on current origin/main d14f067. Commit and publishing pending in this entry.
- Deployment: User requested publication across the website; publish through the pull-request workflow and verify production.

### 2026-10-04 — Codex — Expand Canadian search and answer content

- Added two original buyer guides and a Canadian Buyers category covering Ontario, Montréal, Vancouver, Calgary and national quote comparisons. Visible quick answers and FAQs use matching FAQPage markup; article metadata identifies Wavlon and publication date.
- Added regional discovery to the Canadian guide, Resources, Service, original dual-table article and Blog; added focused UltraCut FAQs. Updated sitemap and llms.txt. No invented offices, response times, reviews, prices or ranking guarantees.
- Based on origin/main b3d94ba (published UltraCut PR #57). Branch codex/canadian-regional-search. Validation and publishing pending.
- Validation completed: 60 sitemap routes, 82 JSON-LD blocks, 65 shared page layouts; desktop/mobile browser checks on eight routes; visible FAQ/schema parity for 12 questions; screenshot review and diff checks passed. Publishing through a reviewed pull request.


### 2026-10-10 — Codex — Expand blogs and Education Center

- Refreshed the existing Resources URL as an Education Center with machine selection, cutting-process and ownership paths. Added three original guides: laser power selection, nitrogen/oxygen/air and double-versus-triple-chuck tube lasers.
- Updated Blog, relevant machine hubs, quote-checklist links, shared navigation labels, sitemap and llms.txt. All other page changes are synchronized navigation labels. Preserved forms, consent scripts, hosting configuration and product specifications.
- Validation: 63 sitemap URLs, 90 HTML files, 88 JSON-LD blocks, 32 inline scripts; 68 synchronized page layouts. Sixteen desktop/mobile route checks and no-JavaScript education navigation pass.
- Based on current origin/main 3eb28c5, which contains merged Analytics PR #59. The older workspace's uncommitted release notes were observed and left intact.
- Branch codex/education-center-guides. Commit/push and review preview pending at this entry; production not changed. See documentation/education-center-2026-10-10.md.

### 2026-10-10 — Codex — Verify Education Center preview

- PR #60, content commit 21bdce3 pushed. Vercel preview deployment checks passed. Authenticated preview requests return HTTP 200 and expected HTML for /resources and all three guides.
- Reviewed desktop/mobile screenshots and confirmed 60 other changed pages contain navigation-only updates outside shared headers/footers. Next: publish the reviewed change and verify production.

### 2026-10-10 — Codex — Add drawing, installation and sample-quality guides

- Added three original guides and three planning illustrations. Updated Education Center, Blog, service/buyer links, sitemap and llms.txt.
- Reviewed HARSLE documentation hub and relevant CAD, installation and precision guides for content gaps; no copied competitor imagery or machine-specific instructions.
- Validation: 66 sitemap routes, 93 HTML files, 94 JSON-LD blocks, 32 inline scripts and 71 synchronized layouts. Sixteen responsive route checks and no-JavaScript navigation pass; screenshots reviewed.
- Branch codex/drawing-installation-quality from origin/main a17c414 (merged PR #60). Commit, review and deployment pending. Separate checkout release notes preserved.

### 2026-10-12 — Codex — Add ownership education and audit competitor links

- Added service request, consumables identification and operator training/handover guides with original illustrations. Updated Education Center, Blog, Service, Parts, site preparation, sitemap and llms discovery.
- No HARSLE/Harsel links found across 66 live sitemap pages or current public source. Removed four outgoing competitor links from the saved review outside the website repository at the user's request.
- Validation: 69 sitemap routes, 96 HTML files, 100 JSON-LD blocks, 32 inline scripts, 74 shared layouts, 16 responsive page checks and no-JavaScript navigation pass. Screenshots and content reviewed.
- Branch codex/ownership-education from current origin/main 7fda505. Commit, preview and publication pending. Existing checkout notes preserved.

### 2026-10-14 — Codex — Repair lead capture and audit traffic

- Reproduced main contact POST HTTP 500 (unsupported company field) and quote/contact insert rollback (notification type check). Applied Supabase migration fix_wavlon_notification_types; retained all existing type values and permissions. Rollback-only inserts pass after repair.
- Added table-specific API payloads, contact quote routing, company preservation, contact/parts/financing lead measurement and funnel events. Improved contact errors and optional details; fixed service phone, mobile grids/tables and removed homepage artificial loader.
- GA4 records only 3 sessions / 8 views through October 13 with consent-limited collection created October 5. Search Console unverified/403; owner tag requested. No recent records in four lead tables.
- Branch codex/lead-conversion-audit based on origin/main 63b82e9. Tests and publication details in documentation/lead-audit-2026-10-14.md. Website commit/preview pending; production DB correction already applied and verified. Prior checkout notes preserved.

### 2026-10-14 — Codex — Align quote-only schema with actual sales flow

- Replaced unsupported Product/Offer markup on 11 public pages with descriptive WebPage and ItemList markup. Retained organization and breadcrumb data, canonical URLs, real images, visible specifications and quote forms. Removed the Tower system InStock claim.
- Updated Precitec generator and documented quote-only markup policy. Extended SEO checks to prevent unsupported shopping markup returning. Updated lastmod only for changed public pages.
- Validation: 69 sitemap URLs, 96 HTML files, 100 JSON-LD blocks and 31 inline scripts pass; schema-only page changes reviewed. Prior local audit notes remain in the previous worktree.
- Branch codex/quote-schema-indexing from current origin/main abbf12e. Commit/preview/publication pending. Search Console API owner access works; browser sign-in requested for individual indexing requests.

### 2026-10-14 — Codex — Configure GA4 conversions and consent-gated Tag Manager

- Saved generate_lead key event (once per event, no value) and three event reporting dimensions through owner's GA4 UI; verified read API. Accepted GTM terms with explicit owner approval and created GTM-KXFXRNWZ; version 2 published with two tags, one allowlisted event trigger, five variables and analytics-consent checks.
- Replaced direct GA4 initialization with consent-gated GTM and structured events. Preserved form success hooks/deduplication, stripped URL query/hash and reset optional event fields. Included container import source and setup/rollback documentation.
- Validation: four analytics privacy/deduplication tests and five API submission tests pass; imported event settings verified in UI. No unrelated edits. Prior worktree release notes preserved.
- Branch codex/gtm-lead-tracking based on origin/main 2d68579. Website commit, preview and production verification pending; GTM container configuration published independently but not loaded by the current live website yet.

### 2026-10-14 — Codex — Improve buyer paths and remove mobile quote obstacles

- Added sheet-series workflow comparison, model-preserving quote links, three product buyer-fit sections and early Canadian buyer CTAs. Added complete-machine routes on 18 source pages and the laser-head guide, with generator updates.
- Corrected unrelated 30kW capacity claims and qualified unsupported blanket statements in affected guides. Fixed contact and ProCut mobile overflow; chat is opt-in and clears the mobile quote dock.
- Validation: 69-route SEO check, 74 shared layouts, five quote-selection, five lead API and four analytics tests; desktop and 390px browser checks. Final diff reviewed. Details in documentation/buyer-conversion-2026-10-14.md.
- User identifies Kartar and Kulwant for CRM follow-up; approved public customer evidence still needed. No outbound alert changes or production test leads in this batch.
- Based on main 8067d5b. Commit, PR and deployment verification pending; prior worktree notes preserved.


### 2026-10-14 — Codex — Add U.S. buyer pages and CRM email alerts

- Added U.S. installation/USD buying page and CAD/USD cost guide, with the first 12 planned buyer answers across eight pages. Owner confirmed Great Neck, Long Island offices and appointment-only visits. Updated discovery, sitemap, shared Canada/USA topbar and footer.
- Applied wavlon_email_alert_outbox migration and deployed a token-authenticated queued email worker for Kartar and Kulwant, using Rise Tek's verified sender. Added automatic schedule, idempotency, leases, retries and restricted access. No public API or form behavior change.
- Validation: 71-route SEO checks, 76 shared layouts, 16 responsive browser checks, 14 existing tests and worker auth/retry tests pass. Live test quote saved; Resend confirms delivery to both recipients. Automated enquiry check and website publication pending.
- Based on main fca847b; prior worktree notes preserved. See documentation/us-buyers-and-alerts-2026-10-14.md.

- Automatic schedule enquiry test also delivered to both recipients; timeout recovery observed with no duplicate sends. Public worker returns 401 without its token. New outbox/config and claim RPC deny public/user access. Final website publication pending.

### 2026-10-14 — Codex — Extend buyer answers and check indexing

- Observed prior U.S. page/CRM-alert branch merged as b7a1579 (PR67); prior release notes in separate worktree preserved.
- Added 14 planned buyer answers across 11 pages, bringing the total to 26. Qualified unsupported financing and adjacent tube-hub promises, and fixed financing mobile overflow. Updated changed-page sitemap dates.
- Validation: 71-route SEO, 76-layout sync, 22 responsive checks, exact answer IDs, quote navigation, no-JavaScript visibility, five existing lead API tests and diff check pass. Content and mobile screenshot reviewed.
- Search Console owner access works but individual indexing submissions are returning Google's submission error. No successful request is claimed. See documentation/buyer-answers-wave-two-2026-10-14.md.
- Branch codex/buyer-answers-wave-two from b7a1579. Commit, reviewed PR, production verification and updated sitemap submission pending.

### 2026-10-14 — Codex — Complete the planned buyer answers

- Added final 14 answers (19, 26–35, 37–39), two process/ownership comparison guides, discovery links and sitemap entries. All 40 planned answers implemented.
- Qualified contradictory service-page warranty, installation and response-time promises; preserved support contacts and section anchors. No forms/API/alerts/tracking changes.
- SEO validates 73 routes/100 HTML/108 JSON-LD; 78 layout sync; 24 responsive checks, exact final IDs, quote navigation and no-JavaScript visibility pass. New guide and service screenshots reviewed.
- Branch codex/buyer-answers-final from 08334e5. Publication pending. Google cost/U.S. retries return submission errors; remaining two retries underway. Details in documentation/buyer-answers-final-2026-10-14.md.

### 2026-10-14 — Codex — Improve priority buyer pages for search and enquiries

- Based on current main cbf56d6; prior release notes preserved in their existing worktree.
- Improved financing enquiry scope and preparation, added an editable cost worksheet and cost methodology, strengthened Canada/USA purchase planning, and added TubeCut comparison with model-dependent limits. Qualified Canadian training/support wording.
- Five pages plus two static assets; no backend, CRM, tracking or form-handler changes. Existing 40 buyer answers preserved. Sitemap dates already October 14 for touched pages.
- Validation: 73-route SEO check, 78 shared-layout sync, 10 existing API/quote-selection tests, five pages at mobile/desktop widths, internal links/anchors, enquiry navigation and no-JavaScript content checks pass. Screenshots reviewed.
- Final diff reviewed locally; commit, PR and production verification pending.

### 2026-10-15 — Codex — Improve machine buyer guidance and trial-to-quote paths

- Added PowerCut and Double Chuck buyer guidance, sample-cut CSV worksheet and targeted enquiry links, plus ProCutter head/machine clarification in page and generator. Updated four sitemap dates.
- Qualified contradictory electrical/compliance, option and response-time wording on touched machine pages. No API, CRM, tracking or routing changes.
- SEO, shared-layout sync, five quote-selection tests, generator syntax and mobile overflow checks pass; desktop section reviewed. Baseline and next measurements in documentation/qualified-buyers-2026-10-15.md.
- Branch codex/qualified-buyer-guides from e3f1730. Local review completed; commit, PR and deployment pending.

### 2026-10-15 — Codex — Connect Canada and USA buyers with industry guidance

- Observed PR71 merged as f300a3b after explicit user approval; prior local release notes preserved in their worktree.
- Updated industry hub metadata, nine application cards and five buyer answers; removed unsupported customer/capacity/compliance claims. Added quote-scope table and relevant internal links, plus discovery sections on Canada and USA pages.
- SEO, internal-link/anchor/ID checks, five quote-selection tests and three mobile overflow checks pass; desktop screenshot reviewed. No backend or tracking changes.
- Branch codex/industry-buyer-intent from f300a3b; commit and PR pending; publication requires review or a specific user-approved exception.

### 2026-10-15 — Codex — Prepare qualified Canada and USA quote requests

- Observed PR72 merged as 0270665; prior local release notes preserved in their worktree.
- Added RFQ comparison CSV, four buyer answers, Education Center buyer toolkit and cost-guide link. Updated relevant sitemap dates.
- SEO, five quote-selection tests, links/fragments, IDs and CSV structure pass. Local browser loopback preview unavailable; hosted preview pending.
- Branch codex/quote-readiness from origin/main 0270665. Publication pending reviewed PR.

### 2026-10-15 — Codex — Correct showcase claims and connect machine enquiries

- Observed PR73 merged as a687f1b; existing release notes preserved in prior worktree.
- Replaced obsolete showcase claims/placeholders with current imagery, existing UltraCut film and model-specific quote links. Added scoped buyer answers; aligned AI-readable company summary and sitemap date.
- SEO, quote-selection, internal references/fragments, IDs and shared-header/footer checks pass. Hosted visual check pending.
- Branch codex/showcase-accuracy from a687f1b; publication follows reviewed PR workflow.

### 2026-10-15 — Codex — Improve component-search buyer guidance

- Observed PR74 merged as 2d529ff; prior local release notes preserved in their worktree.
- Improved head-selection guide with four buyer answers, configuration comparison, trial requirements and Canada/USA machine-buying paths. Removed unsupported universal fit, brand cost/quality and prescriptive cutting claims. Added official manufacturer reference and updated metadata/sitemap.
- SEO and five quote-selection tests pass. No backend, form or tracking changes. Analytics sample remains too small and may include tests; baseline recorded in documentation/head-buyer-guidance-2026-10-15.md.
- Branch codex/head-buyer-guidance; hosted validation and reviewed PR publication pending.

### 2026-10-15 — Codex — Improve Canada/USA sheet-machine buying path

- Observed PR75 merged as f40070e; prior local release notes preserved in their worktree.
- Updated sheet hub metadata, market/service guidance, quote preparation table and three buyer answers. Aligned machine schema and visible cards with configuration-based descriptions; removed unsupported blanket claims. Existing model links, imagery, video and buyer answers preserved.
- SEO, five quote-selection tests, internal fragments/IDs and unchanged shared layouts pass. Hosted preview pending. No backend or tracking changes.
- Owner has not yet approved installation/sample-cut evidence; no case studies added. Branch codex/sheet-market-buyers from f40070e; reviewed PR publication pending.

### 2026-10-15 — Codex — Organize Education Center around buyer decisions

- Observed PR76 merged as 6a83396; prior worktree release notes preserved.
- Added 12 buyer-question navigation links, integrated investment and U.S. resources, direct machine comparisons and Canada/USA metadata. Synchronized CollectionPage directory with 24 visible destinations; moved ownership support after buying topics.
- SEO, five quote-selection tests, fragments/IDs, section balance, schema visibility and unchanged shared-layout checks pass. Hosted preview pending. No forms, backend or tracking changes.
- Branch codex/education-buyer-paths; reviewed PR publication pending.

### 2026-10-15 — Codex — Carry installation context into quote requests

- Observed PR77 merged as ec13e63; prior worktree release notes preserved.
- Added optional installation country and city/province/state fields to contact form. Country-guide main quote links preselect Canada or USA; buyers can change/clear. Context stays in existing CRM message with no schema or analytics change.
- Four new context/form failure-retry tests and 14 existing API/model/analytics checks pass; 73-route SEO passes. Hosted preview pending. No real form submissions or email tests.
- Branch codex/quote-location-context; reviewed PR publication pending.

### 2026-10-19 — Codex — Manual Google Ads base tag

- Added AW-18520923229 to shared consent-gated loader, retaining existing GA4/GTM configuration and denied advertising consent signals. No conversion label or Ads conversion event added.
- Sanitized Ads page/referrer URLs, production-only Ads loading and once-only initialization. Updated disclosures for cookieless signals. No account/tag merge or campaign action.
- Four analytics tests and 73-route SEO checks pass. Publication requires reviewed PR; not deployed.

### 2026-12-18 - Codex - Week 1 Google indexing and search listings

Updated sheet category, UltraCut and tower decision guidance, homepage and automation links/copy, Double Chuck and BLT listings, dual exchange article and eight sitemap dates. Search Console initially showed the first three discovered without indexing. SEO and 390/1440px layout checks passed. Branch codex/indexing-dec18 from a557326. Production and Google follow-up pending at commit.

### 2026-12-20 — Codex — Canadian machine buying and regional quote paths

Week 1 PR 81 merged at 6807fc0. Google accepted three indexing requests and the sitemap on Dec 20. Updated homepage and mobile framing, machines, Canada guide, regional article, tube category, MAX source and service pages plus sitemap on codex/canada-commercial-dec20. Nine form tests, regional quote navigation at 390 and 1440px and SEO checks passed. Release via PR.

### 2026-12-20 — Codex — Week 3 buyer resources

Added paired thickness and speed tables, CAD operating cost calculator, French Québec guide, education and buyer links and sitemap entries. WSL sample speeds are labelled as external data. Verified 81 shared navigation copies, SEO, mobile and desktop layouts, sample calculations, invalid entries and reset. Branch codex/week3-cutting-tools from 13234d1 for PR deployment.

### 2026-12-20 — Codex — Canadian prices, payback and power selection

Added three resources and eight referring page updates, calculator script and sitemap dates. December CAD benchmarks attributed to IronPeak and Bescutter. Calculator and layout checks passed at 390 and 1440px. SEO passed across 79 routes. Branch codex/week4-canadian-pricing from 0e884f7 for PR release.

### 2026-12-20 — Codex — Source selection and cutting costs

Added MAX vs Raycus vs IPG and nitrogen calculator pages, assets/nitrogen-cost.js, a worked plasma comparison, links on seven related pages and sitemap updates. SEO passed for 81 routes. Edge checks at 390 and 1440 px covered layouts, example costs, losses, invalid inputs and reset. Prepared codex/week5-source-gas-cost from dca0e76 for PR deployment.

### 2026-12-20 — Codex — Canadian buyer comparisons and financing

Added Bodor/HSG/Wavlon and Chinese/European buying guides, updated financing with assets/machine-loan.js, seven referring pages and sitemap. Checked 83 sitemap routes, local links, Edge layouts at 390 and 1440 px, loan amounts, fees, invalid values and reset. Prepared codex/week6-canadian-buyers from c75c323 for PR deployment.

### 2026-12-21 — Codex — Canadian laser service and preventive maintenance

Updated service and MAX Photonics source support, seven referring pages, sitemap, interactive maintenance log and printable PDF. SEO passed on 84 routes. Tested mobile and desktop, reset, progress and one-page Letter print. Branch codex/week7-canadian-service from 50cd9e3 for PR deployment.

### 2026-12-21 — Codex — Consumables and cutting heads

Expanded the existing guide, added a cutting head comparison and filterable nozzle chart, linked nine related pages and updated sitemap. Tested store destinations, 390 and 1440 px layouts, overlapping ranges, invalid values and reset. Prepared codex/week8-consumables from 27fea65 for PR release.

### 2026-12-28 — Codex — Week 9 conversion measurement

Added consent-gated Machinist’s Vault clicks to assets/cookie-consent.js, tests and GTM notes on codex/week9-measurement from 3d5a369. Five tracking tests and 86-route SEO check passed. Intercepted the GA4 event with the published container in Edge before release.

### 2026-12-28 — Codex — Week 10 discovery

Added 58 related links on 19 source pages plus shared styles and sitemap dates. Verified at least four referring pages for all 19 targets. Tested 390 and 1440 layouts, consent events and all 86 sitemap routes. Prepared codex/week10-discovery from d8a52e7 for PR deployment.

### 2026-12-28 — Codex — Homepage brand visibility

Updated index.html title, description, visible company name, About link and organization identity. Verified the YouTube channel against the UltraCut video, 375 and 1440 px layout and 86-route SEO checks. Prepared codex/wavlon-brand-search from 396f360 for PR deployment.

### 2026-12-28 — Codex — Week 13 organization data

Pushed 3fe4fe4 on codex/wavlon-identity for PR deployment. Unified the organization ID, sales number and logo on index.html, about/index.html and contact/index.html. Added page relationships, removed the unsupported machine search action and refreshed sitemap.xml. Verified 86 routes, 124 JSON-LD blocks and 512 px logo dimensions.

### 2026-12-29 — Codex — Week 15 homepage heading

Pushed 2390e6f on codex/brand-heading for PR deployment. Added a persistent Wavlon Lasers span inside the single H1 in index.html and refreshed sitemap.xml. Verified all three slides at 375 and 1440 pixels and 86 SEO routes.

### 2026-12-29 — Codex — Week 15 LinkedIn

Homepage H1 deployed via PR 93. Verified LinkedIn against the company website and tagline. Pushed 25c1200 for PR deployment on codex/linkedin-identity. Updated Organization sameAs for index.html, about/index.html and contact/index.html and refreshed sitemap.xml. Site SEO checks passed.
