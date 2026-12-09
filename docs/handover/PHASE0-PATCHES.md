# Phase 0 patches

Eight patch files are present in `docs/protected-patches/`, including the
Judge Arena fail-closed patch. They are all documentation-only, unapplied
proposals. Do not apply any patch until written Phase 0 approval and the
required security review are recorded. The inherited protected-path changes
remain governed by the unmodified Phase 0 guard.

| Patch | Protected scope | Purpose |
| --- | --- | --- |
| `2026-judge-help-faq.patch` | Judge help | Correct the protected judging FAQ. |
| `2026-public-judge-readiness.patch` | Public judges pages and roster | Make judge readiness and publication fail closed pending approved evidence. |
| `2026-judge-arena-guard-fail-closed.patch` | Judge Arena guard | Deny access on lookup errors and missing approval; finding remains unconfirmed and pre-existing. |
| `2026-site-standards-links.patch` | Governance standards component | Correct protected standards links. |
| `2026-nrc-public-remit.patch` | NRC page, app route and redirect generation | Correct public NRC remit and alternate route handling. |
| `2026-security-claims-and-arena-origin.patch` | Governance and Arena SEO | Correct security claims and Arena origin metadata. |
| `2026-legacy-claims-and-seo.patch` | Judges, NRC, governance and Arena metadata | Remove unsupported legacy claims and correct protected SEO. |
| `2026-unreconciled-jury-display.patch` | Judge and jury displays | Remove unreconciled jury display claims. |

The inventory contains eight files, notwithstanding earlier handoff wording
that referred to five patches. All targets must be checked against the
Phase 0 guard's protected-path list before review or application. For the
Judge Arena proposal, rerun isolated tests for returned lookup errors, thrown
errors, missing and pending applications, approved applications, OTP-required
users and authorized admins. Do not test against live services.
