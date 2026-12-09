# Verification evidence

## State

The verification scripts and Playwright specifications have been written for later isolated execution. There are no recorded screenshots, request results, recipients or confirmed browser metadata from this turn. Existing audit tables are historical inventories and can contain stale declarations or expected destinations. The suite reports that drift for reconciliation.

## Command order

After the execution hold is lifted and Phase 0 and staging authorization are recorded:

1. Start from the committed feature branch in a disposable checkout with its pinned dependencies. Verify the approved official form URL and use the same `VITE_NOMINATION_FORM_URL` in the preview build and the Playwright environment. Leave it unset only when verifying the configured repository fallback. The browser checks link destinations and blocks external requests.
2. Run `npm run check:legacy`. To capture Markdown output, run `node scripts/check-legacy-terms.mjs --markdown > docs/evidence/legacy-term-results.md`. Preserve the exit status. Findings are a release hold until corrected or approved as specific exceptions. The checker prints file, line and prohibited term without printing source lines.
3. Run the existing sitemap and redirect generators through the approved release build after review. Inspect the generated diffs, including the `/tickets` and Section 50 redirects. Serve the result through an isolated host that implements the generated `_redirects` rules and real HTTP status codes. A bare Vite preview does not prove hosting redirects.
4. Set `CORRECTIONS_PREVIEW_URL` to the isolated preview origin and run `npx playwright test --config e2e/corrections/playwright.config.ts`. The suite has no web-server launcher and does not submit forms. It exercises the route inventory, canonical pages, forbidden copy and structured data, official nomination hrefs, registration, nominee counts and skip navigation. It saves desktop and mobile screenshots under `docs/evidence/screenshots/`.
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
