# Tasbih Digital Counter v3.1: independent product review

This package builds on v3.0, preserving the 32 sitemap URLs and the five new articles. No production deployment has been made.

## Changes
- Search and filter all existing guide links and dhikr cards, including common spelling aliases, Arabic without vowel marks, and English meanings. HTML remains available without scripts.
- Skip-to-content links and visible keyboard focus across content pages; keyboard count activation now uses the native count button (Tab, then Space/Enter) instead of intercepting page-wide keystrokes. Localized JavaScript requirement and save status on counter pages.
- Home screen installation guide surfaced on homepage; optional native install prompt where browser supports it.
- Counter Undo preserves historical personal best when older history is no longer in retained entries.
- Deleting a custom routine no longer leaves a saved unfinished routine pointing at the wrong index.
- Counter backup scope stated explicitly: separate guided routines are not yet included in exported JSON. No claim that backup restores those routines.
- Service worker cache v31: essential shell installs independently of optional guides/assets; query URLs use canonical cache keys; uncached offline requests show a noindex offline fallback rather than a misleading 404; updates wait for open tabs to close.
- Existing URLs, core design, translations, articles, metadata and data storage format preserved. No advertising or tracking added.

## Validation
Run `python audit/static_audit.py . audit/results/v31-static.json`, `node audit/v3_logic_tests.cjs audit/results/v31-logic.json` and `node audit/v31_feature_tests.cjs` from site root. The latter two are mock-based checks, not browser tests. Real-device testing, HTML validator, external links, production HTTP routing, service worker lifecycle and Lighthouse remain pending. Review install UI and Arabic search with native speakers, and have religious references independently reviewed. Test the v3.0 to v3.1 service worker transition with existing saved counts and a full tab close/reopen.

## Future work (not implemented)
- Full versioned backup of saved custom routines and unfinished routine state; explicit merge/replace handling and tests.
- Reliable multi-tab synchronization, favorites, custom dhikr editing/deletion and optional local session summaries.
- Native-speaker translation of high-value guides, with independent religious review.
- Search Console impressions/queries, indexing and Core Web Vitals assessment; domain acquisition/migration only after planning redirects.
- Real user testing, privacy-preserving aggregate metrics only if explicitly approved; do not track individual worship activity.
