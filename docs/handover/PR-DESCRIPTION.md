# PR description

## Summary

- Applies the public NESA-Africa corrections and accessibility improvements
  already present on `feat/nesa-2026-corrections`.
- Pins the Playwright, user-event and postgres versions older than the
  14-day registry cutoff; adds `axe-core` for offline audits. Resolved package
  URLs remain on `registry.npmjs.org`, with no install lifecycle scripts.
- Adds shared public metadata fallbacks, distinct nominee/school-support
  metadata, the offline-verification production guard, and audit evidence.
- Adds requirements traceability and refreshes the CVO, Phase 0, DB, hosting,
  QA, locale and email handoffs.

## Protected changes and release gates

No protected source path, Phase 0 guard or `docs/phase0/` file is changed by
this PR. Eight protected proposals remain unapplied under
`docs/protected-patches/`; see `docs/handover/PHASE0-PATCHES.md`. Written CVO
and Phase 0 approval, independent security review, database staging evidence,
hosting redirect checks and QA/locale review remain release blockers.

The offline crawl and axe scan do not verify nomination submission, backend
RLS, hosted redirects, production behavior, email delivery or non-English
locale correctness. No live service was contacted and no email was sent.

## Verification

- Type-check and direct Vite build run in a network-isolated namespace. The
  build command is verification-only; never deploy its `dist/` output.
- Rendered crawl: 104/104 public crawl rows HTTP 200, zero rendered
  prohibited-term findings and zero non-local request attempts.
- Axe: baseline 161 violation nodes; final scan zero violations over the 12
  requested routes at desktop and mobile. This is not a WCAG conformance
  claim.
- Full tests and lint: see `docs/evidence/test-results.md` and
  `docs/evidence/isolated-verification-report.md` for the final recorded
  counts and remaining protected failures.

## How to verify locally

Use the ignored dummy `.env.local`, block external network access, and run
only the following verification command in the isolated namespace:

```sh
npx tsx scripts/generate-sitemap.ts
npx tsx scripts/generate-redirects.ts
npx vite build
```

This is verification only, never deploy. Do not run the standard build until
the unchanged Phase 0 guard is approved and passes. Do not test live forms,
email, payments or Supabase.
