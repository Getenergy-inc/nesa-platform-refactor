# Public metadata and structured-data audit

## Method and result

The audit used the network-isolated rendered crawl in
`docs/evidence/route-crawl.csv`. The crawl derives its route set from the
generated sitemap, public navigation and the public correction-route
registry; it records 136 route rows, including routes intentionally excluded
from crawling.

| Check | Result |
| --- | ---: |
| Public crawl rows | 104 |
| Public rows returning HTTP 200 | 104 |
| Other rows recorded but not crawled | 32 (7 admin-only, 9 authenticated-only, 16 protected) |
| Public rows with a title, description, canonical, Open Graph and Twitter metadata | 104 |
| Canonical page groups after alias consolidation | 83 |
| Canonical groups with duplicate title, description, canonical, OG title/description/URL or Twitter title/description | 0 |
| Non-local request attempts | 0 |

Canonical and fallback metadata use the configured site origin in
`src/config/siteOrigin.ts`. The previously identified title/description
collisions were corrected: the Africa Education Icon nominee directory now
has a distinct title and description, and the special-needs school support
page has a distinct pending-approval description. Shared route metadata
supplies canonical and social tags for public routes without a page-specific
metadata block.

## Sitemap and robots

The generated `public/sitemap.xml` contains 71 unique URLs from the intended
public correction routes, award tiers and regional nominee routes. The
offline comparison found no duplicate sitemap URLs, redirect-only sources
or private/admin route prefixes in the sitemap. `public/robots.txt` declares
`https://nesa.africa/sitemap.xml` and disallows private application areas.
This validates the generated files, not their deployed HTTP responses or
hosting redirect behavior.

## Structured data

The crawl recorded 138 JSON-LD blocks. No block advertises a Lagos event,
ticket, price or public venue. “Voting” appears in FAQ/schema copy only as a
negative statement that there is no public voting in 2026; it is not an
offer or voting action. No JSON-LD block advertises public voting.

## Scope limitation

This crawl is based on the configured sitemap/navigation/correction-route
inventory, not an exhaustive parse of every React Router declaration.
`/about/nesa-africa-2026` and `/upcoming-events` are directly declared in
`src/App.tsx` but are not in the sitemap or public correction-route registry;
the shared metadata marks routes outside that registry `noindex`. Their
publication and crawl inclusion remain unconfirmed and should not be counted
as part of the 104-row crawl result. `/programs/nesa-africa` redirects to `/`
and is not an active rendered route.
