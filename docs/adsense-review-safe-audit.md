# AdSense review-safe quality changes — December 2026

This branch deliberately preserves existing public URL paths, authentication, payments, Supabase blog storage, TTS generation, and audio assets. It does **not** guarantee approval.

## Implemented
- Added human-useful homepage resource cards explaining script-duration planning, export planning, and guides.
- Improved free calculators with worked examples, formulas, limitations, practical workflow, user FAQs, and links to relevant pages.
- Removed unsupported absolute assurances, competitor marketing rhetoric, and some inconsistent feature claims from homepage/tools/metadata.
- Updated blog article author rendering to use each post's `author_name` instead of a hard-coded invented identity; replaced unverifiable 8-year engineer biography with a transparent editorial note and correction contact.
- Improved blog listing copy and canonical metadata; added canonical for articles.
- Added Free Tools to desktop/mobile navigation; improved footer.
- Removed unsupported SearchAction schema referencing nonexistent `/search` route and unverified social profile references.
- Sitemap now selects only `status='published'` like actual blog page; it no longer fabricates a current last-modified date on every build.
- Made AdSense publisher ID configurable through `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` while retaining existing fallback until ownership is confirmed.

## CRITICAL: Publisher ID mismatch — owner action required
The AdSense account link shared by the owner references `pub-5238937416358061`. Existing source-code `public/ads.txt` and layout were set to `pub-9051515195236723`. **Do not assume which publisher account owns this website.** Verify it in the AdSense account first.

Once verified, set `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-<verified-id>` in hosting settings and align `public/ads.txt` with the matching `pub-<verified-id>`. Inactive/mismatched ads.txt can block verification. Rebuild and verify deployed source and https://www.flashtts.com/ads.txt.

## Supabase blog article improvements not possible from source alone
The published posts live in Supabase `blog_posts`, not Markdown files in this repository. The source change improves the article template but does not rewrite the existing database article bodies. Audit actual article text, fix unsupported claims, add original screenshots only when genuine, verify citations, and preserve existing slugs and dates. Update editorial and author entries with real identities. Do not invent tests or audio samples.

## Manual QA before merge
1. Run `npm ci && npm run lint && npm run build` with actual application environment variables. This branch was changed via GitHub connector; these commands were not run here.
2. Check homepage JSON-LD syntax, mobile navigation, free calculator results, blog post author and structured data.
3. Inspect /robots.txt, /sitemap.xml, /ads.txt and published blog canonicals on production.
4. Confirm actual offered language counts, voice counts, plans and third-party comparison prices across *all* public pages. This branch only updates the selected highest-priority pages.
5. Check every unverified founder/team identity claim on /about; real owner must supply accurate biography.
6. Avoid merging or deploying until build checks pass and AdSense publisher ownership is verified.
