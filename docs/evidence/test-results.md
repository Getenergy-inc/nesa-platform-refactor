# Correction branch test and lint results

| Check | Baseline `c1d7f3fe` | Correction branch | Classification |
| --- | --- | --- | --- |
| Full Vitest suite | 583 passed, 21 failed (604 total) | 611 passed, 4 failed (615 total) | `ArenaSeoCoverage.test.ts` has four failures because protected NRC layout source files do not match the test's expected `workspace` attribute. These remain blocked; protected code was not changed. Baseline dependency caveat: see `baseline-results.md`. |
| Focused correction tests | Not applicable | 163 passed | Pass |
| Follow-up admin/legacy-flow checks | Not applicable | 22 passed (22/22) | Pass; includes the `/admin/volunteers` non-admin redirect and legacy AGC/nomination-flow coverage. |
| ESLint | 382 errors, 102 warnings | 372 errors, 100 warnings | Net decrease of 10 errors and 2 warnings; no mass-fix of legacy lint debt. |
| Public-route Playwright checks | Not applicable | 80 passed | Includes all 37 public correction routes on desktop/mobile, nominee and registration states, and skip-link focus. Metadata assertions wait for Helmet hydration. See `docs/evidence/run-logs/corrections-public-playwright.log`. |
| Axe scan | Not applicable | Baseline: 161 node-level violations across 9 rules; final: 0 | Final scan covers the 12 requested routes at desktop and mobile. Automated findings are not a WCAG conformance claim; see `docs/evidence/axe-results.csv`. |

The initial wider corrections run had 45 failures: 38 redirect assertions
expected hosting-level 301 responses that Vite preview does not implement,
and seven public-route/accessibility checks exposed the FAQ redirect loop,
nomination-guide CTA classification, duplicate skip links, and missing FAQ
canonical metadata caused by that loop. Those public-route issues were fixed
without weakening assertions. The final focused run passed 80/80; its
metadata assertions wait for client-side Helmet hydration. A separate
unfiltered inventory run enumerated 1,450 cases and was stopped after ten
minutes; it is not counted as a pass. Hosting redirect behavior remains
unverified. No failing Vitest assertion was weakened. The four protected
Arena/NRC failures are classified as blocked, not fixed.
