# Correction branch test and lint results

| Check | Baseline `c1d7f3fe` | Correction branch | Classification |
| --- | --- | --- | --- |
| Full Vitest suite | 583 passed, 21 failed (604 total) | 610 passed, 4 failed (614 total) | The four branch failures are in protected Arena/NRC coverage and remain blocked; protected code was not changed. Baseline dependency caveat: see `baseline-results.md`. |
| Focused correction tests | Not applicable | 163 passed | Pass |
| Follow-up admin/legacy-flow checks | Not applicable | 22 passed (22/22) | Pass; includes the `/admin/volunteers` non-admin redirect and legacy AGC/nomination-flow coverage. |
| ESLint | 382 errors, 102 warnings | 372 errors, 100 warnings | Net decrease of 10 errors and 2 warnings; no mass-fix of legacy lint debt. |
| Public-route Playwright checks | Not applicable | 80 passed | Includes all 37 public correction routes on desktop/mobile, nominee and registration states, and skip-link focus. See `docs/evidence/run-logs/corrections-public-playwright.log`. |

The initial unfiltered corrections run had 45 failures: 38 redirect assertions
expected hosting-level 301 responses that Vite preview does not implement, and
seven public-route/accessibility checks exposed the FAQ redirect loop,
nomination-guide CTA classification, duplicate skip links, and missing FAQ
canonical metadata caused by that loop.
The public-route issues were fixed without weakening assertions; the focused
rerun passed. Hosting redirect behavior remains unverified and is explicitly
not claimed as a pass. No failing Vitest assertion was weakened. The four
protected Arena/NRC failures are classified as blocked, not fixed.
