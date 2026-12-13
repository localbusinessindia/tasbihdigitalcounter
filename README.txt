TASBIH DIGITAL COUNTER — SITEMAP / SERVICE WORKER FIX

This is a targeted patch for the current GitHub main branch, not a replacement for the entire website.

Replace these three files in the repository root:
  1. sitemap.xml
  2. sw.js
  3. _headers

Then commit/push to the branch connected to Netlify and wait for a successful production deploy.

Why sw.js changes:
- The previous worker included /sitemap.xml in its precache list.
- It served cached non-navigation files cache-first, which could keep an old sitemap after a sitemap-only change.
- This patch bumps the cache to v15, removes the sitemap from precache and sends sitemap.xml / robots.txt directly to the network.

Why _headers changes:
- Adds an explicit XML Content-Type and no-store cache policy for sitemap.xml.
- Makes sw.js revalidate and keeps robots.txt fresh.

The sitemap contains the 32 URLs present in the current public GitHub main branch listing, with the lastmod date retained as 2026-12-09. Confirm actual page modification dates before changing lastmod in future.

After deployment:
1. Open DevTools > Application > Service Workers and check that the active worker is v15 (or close all site tabs and reload so it activates).
2. Open https://tasbihdigitalcounter.netlify.app/sitemap.xml?verify=20261213
3. The browser should show an XML document, not just concatenated URL/date text.
4. The response should have Content-Type: application/xml; charset=utf-8.

This patch does not certify live Netlify deployment settings or Search Console indexing.
