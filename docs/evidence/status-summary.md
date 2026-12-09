# Requirements traceability status summary

Source: `docs/source/REQUIREMENTS.md`, section 3. The traceability CSV contains all 78 IDs (E01–E66, B01–B03, C01–C02 and M01–M07). Statuses are assigned conservatively: no requirement is marked VERIFIED where the full acceptance evidence or required external approval is still outstanding. Route crawl rows establish only the rendered route/status and do not establish nomination submission, backend RLS, hosted redirects, production behavior or non-English locale correctness.

## Counts by status

| Status | Count |
| --- | ---: |
| VERIFIED | 0 |
| IMPLEMENTED-UNVERIFIED | 1 |
| PATCH-PENDING-PHASE0 | 2 |
| NEEDS-CVO | 33 |
| NEEDS-DB-TEAM | 11 |
| NEEDS-HOSTING | 4 |
| NEEDS-QA | 15 |
| NEEDS-LOCALE-REVIEW | 1 |
| NOT-STARTED | 0 |
| NOT-A-CODE-TASK | 11 |

## Counts by requirement group

| Group | Total | VERIFIED | IMPLEMENTED-UNVERIFIED | PATCH-PENDING-PHASE0 | NEEDS-CVO | NEEDS-DB-TEAM | NEEDS-HOSTING | NEEDS-QA | NEEDS-LOCALE-REVIEW | NOT-STARTED | NOT-A-CODE-TASK |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| E01-E16 | 16 | 0 | 1 | 0 | 3 | 5 | 1 | 3 | 0 | 0 | 3 |
| E17-E62 | 46 | 0 | 0 | 2 | 26 | 5 | 1 | 11 | 1 | 0 | 0 |
| E63-E66 | 4 | 0 | 0 | 0 | 2 | 0 | 1 | 1 | 0 | 0 | 0 |
| B | 3 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 1 |
| C | 2 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 |
| M | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7 |

## Interpretation

- `NEEDS-CVO`, `NEEDS-DB-TEAM`, `NEEDS-HOSTING`, `NEEDS-QA` and `NEEDS-LOCALE-REVIEW` identify external decisions or verification that remain open.
- `PATCH-PENDING-PHASE0` refers only to protected changes documented under `docs/protected-patches/`; no protected source was edited.
- The email audit is static source evidence only; it does not prove delivery or deployed scheduler/database state.
- No accessibility conformance claim is made from the automated axe scan.
