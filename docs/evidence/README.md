# Verification evidence

## State

The verification-only build and rendered crawl have been run in the isolated
environment. The crawl covered 136 routes: 104 PUBLIC routes returned HTTP
200, while seven ADMIN-ONLY, nine AUTHENTICATED-ONLY, and 16 PROTECTED routes
were recorded as not crawled. It found zero rendered prohibited-term hits and
zero non-local request attempts. See `isolated-verification-report.md`,
`route-crawl.csv`, and `rendered-legacy-findings.csv`.

The final targeted corrections Playwright run passed 80 checks and saved
desktop 1366×900 and mobile 390×844 screenshots. The follow-up crawl records
104/104 public rows as HTTP 200, with title, description, canonical, Open
Graph and Twitter metadata, zero rendered prohibited-term findings and zero
non-local request attempts. Its 83 canonical page groups have no metadata
duplicates. The generated sitemap contains 71 unique public URLs and excludes
redirect-only and private routes. The axe baseline recorded 161 node-level
violations across nine rules; the final scan has zero violations across the
12 requested routes at desktop and mobile. These are automated findings, not
a WCAG conformance claim. The unfiltered 1,450-case inventory run was not
completed; hosting redirect assertions remain unverified because Vite
preview does not implement `_redirects`. A follow-up run passed 22/22
targeted admin-route and legacy-flow tests. The Phase 0 guard remains
unsatisfied, so verification output must never be deployed.

## Command order

After the execution hold is lifted and Phase 0 and staging authorization are recorded:

1. Start from the committed feature branch in a disposable checkout with its pinned dependencies. Verify the approved official form URL and use the same `VITE_NOMINATION_FORM_URL` in the preview build and the Playwright environment. Leave it unset only when verifying the configured repository fallback. The browser checks link destinations and blocks external requests.
2. Run `npm run check:legacy`. To capture Markdown output, run `node scripts/check-legacy-terms.mjs --markdown > docs/evidence/run-logs/legacy-term-results.md`. Preserve the exit status. Findings are a release hold until corrected or approved as specific exceptions. The checker prints file, line and prohibited term without printing source lines.
3. Run the existing sitemap and redirect generators through the approved release build after review. Inspect the generated diffs, including the `/tickets` and Section 50 redirects. Serve the result through an isolated host that implements the generated `_redirects` rules and real HTTP status codes. A bare Vite preview does not prove hosting redirects.
4. Set `CORRECTIONS_PREVIEW_URL` to the isolated preview origin and run the
   focused public checks:
   `NODE_OPTIONS=--import=tsx npx playwright test --config e2e/corrections/playwright.config.ts --grep "public evidence|nominees shows public status without counters|registration is by invitation|skip link moves keyboard focus to main content"`.
   The suite has no web-server launcher and does not submit forms. It checks
   the public routes, canonical metadata, forbidden copy and structured data,
   official nomination hrefs, registration, nominee counts and skip
   navigation. It saves viewport-sized desktop/mobile screenshots under
   `docs/evidence/screenshots/`. The unfiltered inventory also includes
   hosting redirect checks; run that only through an isolated host that
   implements `_redirects`.
5. In the authorized environment, review all failing and unresolved inventory rows. Complete manual keyboard, screen-reader, zoom, contrast, reduced-motion, captions, forms and mailbox delivery checks with isolated fixtures. Confirm roles, hosted webhook and scheduler retirement and rollback. Fill the release checklist and record written approval.

## Evidence index

- [Discrepancy snapshot](discrepancy-summary.md)
- [Legacy-term review](legacy-term-report.md)
- [CTA review](cta-audit.md)
- [Metadata and structured-data review](metadata-audit.md)
- [Terminology](terminology-audit.md)
- [Nomination-status reconciliation](nomination-status-reconciliation.md)
- [Email review](email-audit.md)
- [Security claims](../audit/security-claims.md)
- [Release checklist](../RELEASE-CHECKLIST.md) and [rollback](../ROLLBACK.md)
