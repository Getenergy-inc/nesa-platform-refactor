# QA handoff

Run only against an approved isolated preview with synthetic data. Do not
submit live Google Form entries or test live email, payment, or Supabase
services.

## Stephen — nomination flow and CTAs

1. Run focused unit checks:
   `npx vitest run src/test/official-nomination-link.test.ts src/components/nominate/__tests__/GoogleFormDisplay.offline.test.tsx`
2. Start the isolated preview after the verification/build gate is approved,
   set `CORRECTIONS_PREVIEW_URL` to its local origin, then run:
   `NODE_OPTIONS="--import=tsx" npx playwright test --config e2e/corrections/playwright.config.ts`
3. Check every rendered nomination CTA destination against the approved
   nomination form configuration. Verify the form link only; do not submit an
   entry or create a live-form test record.
4. Return the unit and Playwright logs, CTA destination report, desktop/mobile
   screenshots, route status/final URL, console errors, and request-host
   summary.

The Playwright configuration does not start a server or submit forms. Its
browser checks must be run with external egress blocked.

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
