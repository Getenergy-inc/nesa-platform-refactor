# Isolated verification report

**Date:** 2026-12-09

**Branch:** `feat/nesa-2026-corrections`

**Verification build:** pass, verification-only; never deploy

**Phase 0 guard:** still blocked; the standard build remains unavailable

## Safety and execution

- The ignored `.env.local` override was present and `git check-ignore` confirmed it is ignored. The effective production and development mode configuration used the dummy local Supabase values. Neither those values nor tracked `.env` values were printed or inspected.
- The verification build used `npx tsx scripts/generate-sitemap.ts`, `npx tsx scripts/generate-redirects.ts`, and `npx vite build` inside a network-isolated namespace. It did not use `npm run build`, change the guard, or bypass the Phase 0 block.
- The namespace had loopback only. The crawl observed zero non-local request attempts. The only failed request host recorded was `127.0.0.1`, the dummy local endpoint; no live Supabase, form, payment, email, or other production service was contacted.
- The final Phase 0 guard rerun exited 1 and reports 51 protected paths relative to its default `origin/main` base (`878cd628f3e435b7800cc705d5a0a9872675262c`, using merge-base `6d06b4423daeaf99bff4791361e724d6a7264e51`). The requested `c1d7f3fe` comparison has no protected-path intersection; the guard's older base is why those existing protected changes appear. Approval and independent security sign-off remain unmet. The standard build must remain blocked. See `docs/evidence/run-logs/phase0-guard-final.log` and `phase0-guard-step1.md`. The Vite output is not deployable.

## Rendered crawl

The generated sitemap and header, footer, and navigation links contributed 136 routes:

| Result | Count |
| --- | ---: |
| Public routes crawled | 104 |
| Public routes with HTTP 200 | 104 |
| Admin-only routes marked not crawled | 7 |
| Authenticated-only routes marked not crawled | 9 |
| Protected routes marked not crawled | 16 |
| Rendered prohibited-term findings | 0 |
| Non-local request attempts | 0 |

`docs/evidence/route-crawl.csv` records the final URL, status, rendered text, title, description, canonical, Open Graph data, JSON-LD, links, console errors, and request outcomes. `docs/evidence/rendered-legacy-findings.csv` contains only its header because no public rendered finding matched `PROHIBITED_TERMS`.

The final rendered count is zero; the static source scan is not used as the
public rendered-finding count. Data-dependent UI used only the dummy local
endpoint; the nominees view displayed its approved empty state, and local
backend request failures are recorded in the crawl CSV.

The final crawl recorded title, description, canonical, Open Graph and Twitter
metadata for all 104 public rows. The 83 canonical page groups have no
duplicate title, description, canonical, OG title/description/URL or Twitter
title/description. The metadata audit records the sitemap, robots, JSON-LD and
the two declared-but-out-of-inventory routes. The Playwright suite captured
all 37 public correction routes; desktop screenshots are 1366×900 and mobile
screenshots are 390×844 under `docs/evidence/screenshots/`. Authenticated,
admin, and protected routes have no screenshots.

The axe baseline contains 161 node-level violations across nine rules. The
final scan has zero violations across the 12 requested routes at desktop and
mobile. These automated results are not a WCAG conformance claim.

## Tests and lint

- The latest full Vitest run on the correction branch reported 611 passing tests and four failures (615 total). `ArenaSeoCoverage.test.ts` expects a `workspace` attribute in four protected NRC layout source files; those failures remain blocked and protected source was not changed.
- The focused correction tests reported 163 passing tests.
- A follow-up targeted run passed 22/22 admin-route and legacy-flow tests, including the non-admin `/admin/volunteers` redirect.
- Branch lint reported 372 errors and 100 warnings; the recorded baseline is 382 errors and 102 warnings. Detailed baseline and branch counts are in `docs/evidence/baseline-results.md` and `docs/evidence/test-results.md`.
- The focused public-route and accessibility Playwright checks passed 80/80, including desktop/mobile evidence for all 37 public correction routes. The unfiltered inventory expands to 1,450 cases and was not completed; hosting redirect behavior remains unverified because Vite preview does not implement `_redirects`. See `docs/evidence/run-logs/corrections-playwright.log` and `docs/evidence/run-logs/corrections-public-playwright.log`.

## Remaining controls

- The standard build guard, protected Judge Arena patch, and protected page code remain unchanged.
- The Judge Arena lookup-error condition is documented as unconfirmed and pre-existing in `docs/security/judge-arena-guard-finding.md`; its fail-closed change remains unapplied in `docs/protected-patches/2026-judge-arena-guard-fail-closed.patch`.
- Database RLS, production deployment, external form submission, email delivery, payment flows, and locale review were not tested in this offline run.
