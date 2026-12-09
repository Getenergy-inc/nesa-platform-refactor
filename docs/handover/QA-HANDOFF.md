# QA handoff

Run only against an approved isolated preview with synthetic data. Do not
submit live Google Form entries or test live email, payment, or Supabase
services.

## Stephen — nomination flow and CTAs

1. Run focused unit checks:
   `npx vitest run src/test/official-nomination-link.test.ts src/components/nominate/__tests__/GoogleFormDisplay.offline.test.tsx`
2. Start the isolated preview after the verification/build gate is approved,
   set `CORRECTIONS_PREVIEW_URL` to its local origin, then run the public
   corrections checks:
   `NODE_OPTIONS="--import=tsx" npx playwright test --config e2e/corrections/playwright.config.ts --grep "public evidence|nominees shows public status without counters|registration is by invitation|skip link moves keyboard focus to main content"`
   The all-inventory run also checks hosting redirects and requires an
   isolated host that implements the generated `_redirects` rules; Vite
   preview alone does not establish those statuses.
3. Check every rendered nomination CTA destination against the approved
   nomination form configuration. Verify the form link only; do not submit an
   entry or create a live-form test record.
4. Return the unit and Playwright logs, CTA destination report, desktop/mobile
   screenshots, route status/final URL, console errors, and request-host
   summary.

The Playwright configuration does not start a server or submit forms. Its
browser checks must be run with external egress blocked.

## Final offline evidence and remaining QA

- The final recorded public crawl covers 104 PUBLIC route rows, all HTTP 200,
  with zero rendered prohibited-term findings and zero non-local request
  attempts. It does not verify nomination submission, backend RLS, hosted
  redirects, email delivery or non-English locale copy.
- The final axe scan is recorded in `docs/evidence/axe-results.csv`: the
  baseline had 161 violation nodes across nine rules and the final scan had
  zero on the 12 requested routes at desktop and mobile. This automated
  result is not a WCAG conformance claim; independent keyboard, screen-reader,
  zoom, contrast, reduced-motion and form-error checks remain required.
- Return manual observations and evidence by route and viewport. Record any
  discrepancy, expected behavior, observed behavior, screenshot/log path and
  reviewer. Do not submit a live form or contact a production service.

## Rashmi — cross-site terminology and locale review

1. Compare public terminology and navigation against the approved source
   material and `docs/evidence/route-crawl.csv`.
2. Review every row in `docs/handover/LOCALE-REVIEW.md` with a qualified human
   reviewer. Do not machine-translate; record the key, locale, file, decision,
   and reviewer.
3. Confirm that no unapproved public voting, gala/ticket, AGC, winner/finalist,
   or verification claim is rendered on the authorized public surfaces.
4. Return the reviewed checklist, specific source references for any proposed
   change, and before/after screenshots for changes approved by the content
   owner.

Neither QA role should access protected workspaces or production data as part
of this handoff.
