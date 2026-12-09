# Tasbih Digital Counter | SEO & UX upgrade v3.0

Prepared December 9, 2026. Source: user-provided repository ZIP (November 23, 2026 snapshot), live homepage and ten supplied competitor URLs. This is an implementation and source-level assessment, not a live ranking or traffic report. The new version is not deployed.

## 1. Competitor findings and response

| Competitor | Observed strength | Implemented response / opportunity |
|---|---|---|
| https://tasbih.info/ | Immediate counting, Arabic meanings, presets, guided routine, personalization and premium tools | Prominent counter, simplified controls, routine shortcuts, no account requirement |
| https://tasbeehdigital.com/ | Clear search-targeted introduction, keyboard shortcuts, completed rounds and related guides | Keyword-relevant title, concise lead, Z undo, seven-day history, guides |
| https://sibha.app/ | Tap-anywhere simplicity, offline usage, no account, multiple languages | Focus mode, offline deep-link fallback, privacy explanation, five existing languages |
| https://www.assabile.com/dua/tasbih-counter | Established Islamic ecosystem, narrated after-salah and bedtime sequences | Added 33-33-33 + full tahlil routine and source-linked count guide |
| https://shukrbeads.com/ | Rich dhikr selection, modes, stats, premium library | Local seven-day history and preserved custom dhikr/routines; future research: count-down mode |
| https://zikirmatik.app/ | Turkish-language focus and broad Islamic resources | Preserve Turkish interface and hreflang; later translate high-value guides with native review |
| https://tasbeehcounter.app/ | Native-app emphasis, browser demo, Ramadan resources | Browser-first experience and Ramadan routine guide; preserve PWA install support |
| https://tasbihcounter.net/ | General tally tools and export formats | Maintain Islamic focus, preserve custom counters and backup exports |
| https://tasbihcounts.com/ | Broad language selection, history, leaderboard and advanced modes | Private seven-day history and streamlined controls; no artificial social comparison |
| https://sibha.app/counter-tasbeeh/ | Alternate spelling search landing page | Natural spelling variation coverage on primary canonical page rather than duplicate keyword pages |

Competitor observations derive from fetched page content. Visual styling, actual speed, backlink authority, rankings, conversions and all premium functionality were not independently benchmarked. No search-volume estimates or fabricated keyword metrics are included.

## 2. Search intent and URL map

| Intent / potential queries | Landing page | Status |
|---|---|---|
| online tasbih counter; digital tasbeeh counter; dhikr counter online; zikr counter; free tasbeeh | / | Revised title, copy and UX |
| tasbih counter 33, 34, 99, 100, 1000; no limit; why 33 or 99 | /tasbih-counts-33-99-100 and / | New guide with one-click presets |
| how to use a digital tasbih; online prayer beads | /digital-tasbih-beginner-guide and /what-is-tasbih | Preserved |
| SubhanAllah meaning; Alhamdulillah meaning; Allahu Akbar meaning; Astaghfirullah counter; La ilaha illallah meaning; durood | /subhanallah, /alhamdulillah, /allahu-akbar, /astaghfirullah, /la-ilaha-illallah, /salawat-durood | Preserved |
| SubhanAllahi wa bihamdihi 100 times, Arabic, meaning | /subhanallahi-wa-bihamdihi | New guide and deep link |
| after salah tasbih, 33-33-34, 33-33-33-1 | /dhikr-after-salah, /tasbih-counts-33-99-100 | Preserved and new sequence |
| bedtime tasbih, Fatimah tasbih | /tasbih-before-sleep | Preserved |
| morning and evening adhkar | /morning-evening-adhkar | Preserved, starter routines |
| Ramadan dhikr routine | /dhikr-in-ramadan | New guide |
| offline tasbeeh, saved count, restore backup, vibration support | /tasbih-counter-offline | New guide |
| how to count tasbih on fingers, counting beads or fingers | /tasbih-on-fingers, /digital-vs-physical-tasbih | New and existing guide |
| install tasbih on iPhone/Android | /add-tasbih-to-home-screen | Preserved |
| 99 Names of Allah, printable list | /99-names-of-allah | Preserved PDF and study feature |
| Arabic, Urdu, Indonesian, Turkish counter | /ar, /ur, /id, /tr | Preserved interface and canonical/hreflang |

This is a qualitative query map, not an exhaustive Google Search Console query export. Future opportunities: richer translated guides, verified audio, improved round and countdown controls if demand is established, and optional complete routine backup. Avoid building near-identical pages for spelling variants or automatically generating thin translated content.

## 3. Changes implemented

- Updated green, ivory and muted gold theme with responsive CSS, clear typography, navigation on the English homepage, visible primary counter, grouped settings, mobile-friendly controls and reduced decorative motion. Existing guide pages share the visual styles. New seven-day history is on the English counter; localized pages retain shared counting behavior and settings layout.
- Added 34 and 1000 English presets, Z keyboard undo, visible history and a guided alternate after-salah routine (33 + 33 + 33 + full tahlil) supported by Sahih Muslim 597a. Existing 33-33-34 and bedtime routines retained.
- Fixed undo across a routine transition, old custom target loss on reload/import, date rollover and local calendar day calculation, deep-linked session resumption, selected target accessibility, integer validation, import replacement behavior and routine completion when some steps are skipped. Undo is intentionally limited to recent taps in the current page session, rather than guessing which past-day counts to subtract. Counts remain stored on reload. The routine player is still English and separate from the main counter.
- Existing URLs, redirects, canonical domain, locale alternates, Google verification file, privacy page and 99 Names study PDF preserved. New URLs added to sitemap and offline cache. No fake reviews, ratings, or unnecessary FAQ rich-result claims. Updated homepage WebApplication markup; new guides use Article and BreadcrumbList JSON-LD.
- Original content additions are in English, with direct references where making religious claims. Have a qualified reviewer validate religious text before publishing; no scholarly review is claimed. Source links: https://sunnah.com/muslim:596a ; https://sunnah.com/muslim:597a ; https://sunnah.com/muslim:2727a ; https://sunnah.com/bukhari:6405 ; https://sunnah.com/abudawud:1501 ; https://sunnah.com/abudawud:1502 .
- Preserved local-first storage and disabled advertising configuration from supplied source. No analytics or tracking added. Existing speech aid depends on browser/device Arabic speech support; the supplied archive has no verified audio recordings. Counter backups do not include separately stored custom routine-player data.

## 4. New articles (complete HTML pages)

1. `/tasbih-counts-33-99-100` — Tasbih Counts: 33, 99 and 100 Explained.
2. `/subhanallahi-wa-bihamdihi` — SubhanAllahi wa Bihamdihi: Meaning & 100 Dhikr Counter.
3. `/tasbih-counter-offline` — Offline Tasbih Counter: Save, Restore & Back Up Dhikr.
4. `/dhikr-in-ramadan` — Dhikr in Ramadan: A Practical Daily Routine.
5. `/tasbih-on-fingers` — How to Count Tasbih on Your Fingers.

Each includes unique title, description, canonical, social metadata, internal links, useful answers and relevant tool links. Dates in new pages use the preparation date; change to the real publication date if deploying later. Sitemap contains 32 indexable URLs (27 existing + 5 additions).

## 5. QA evidence and limitations

- 18 source audit checks passed; 2 blocked (Nu HTML validator unavailable and complete external link reachability not tested). See `audit/results/v3-static.json`.
- 7 JavaScript logic tests passed using Node and a lightweight DOM mock. See `audit/results/v3-logic.json`. This is NOT a real browser test, and does not verify UI rendering, device haptics, service worker installation, visual layout, screen-reader behavior, or routine player interaction end-to-end.
- Playwright Chromium navigation to the local test URL was blocked by environment policy (`ERR_BLOCKED_BY_ADMINISTRATOR`). No screenshots or Lighthouse/CWV measurements were obtained. No live deployment, Search Console, server logs, backlink data or indexed-page inspection were available.
- Static check run: `python audit/static_audit.py . audit/results/v3-static.json` (Python dependencies as required by the original audit). Node: `node audit/v3_logic_tests.cjs audit/results/v3-logic.json`. Original generator scripts and legacy audit docs are retained for reference; do not regenerate using the pre-v3 tools without merging the changes.

## 6. Deploy and verify

1. Back up the existing GitHub repository and the live Netlify deploy. If you use the counter personally, export your local data before switching versions.
2. Unzip the v3 website archive and copy its contents into the repository root. Keep `_redirects`, `_headers`, `netlify.toml`, `robots.txt`, `sitemap.xml`, icons and manifest. Publish directory remains `.`; no build command required. Do not create a new Netlify URL unless doing a temporary preview deploy. A new domain is not required for this update.
3. Deploy to a Netlify preview first. Test on physical Android and iPhone, desktop Chromium/Firefox/Safari, light/dark mode and all languages. Verify the large count button above the fold, layout at 320/390/768/1440 px, settings, history, focus exit, all target buttons, custom dhikr, reset, keyboard and screen reader. Test both post-salah sequences, bedtime, pause/resume, completion, and custom routine handling. Check no console errors.
4. Verify first successful service worker cache, airplane-mode reload, query-string links offline, export/import and recovery of legacy local data. Test the new pages and old URLs (HTTP 200, `.html` redirects, missing route HTTP 404). Run Nu HTML Checker and Lighthouse mobile. Validate structured data through Schema Markup Validator; Google Rich Results Test can check supported types but appearance is not guaranteed.
5. After passing the preview checks, deploy to the existing production site. Submit `/sitemap.xml` in Google Search Console and inspect the homepage and five new guide URLs. Check Google-selected canonical, crawl/render, page indexing and Core Web Vitals. Review religious references before going live.
6. Capture pre-launch Search Console baseline: clicks, impressions, CTR, average position by page, query and country, indexed URLs, and CWV. Compare at 28 and 56 days, accounting for seasonality. Add content based on real unmet queries, not a fixed word count. Pursue relevant earned links from Islamic educational resources and useful tool directories, not spam link schemes. Rankings are not guaranteed.

Google guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content ; https://developers.google.com/search/docs/specialty/international/localized-versions ; https://developers.google.com/search/docs/appearance/structured-data/software-app .
