# External TODO

All deadlines below use the requested schedule: reply by **10 December, 18:00
IST**; make the release go/no-go decision on **11 December**. No production
credentials or service values belong in this document.

| Item | Owner role | Exact action | File or value it plugs into | Verification to return |
| --- | --- | --- | --- | --- |
| Phase 0 message and sign-off | CVO / Phase 0 approver | Provide the approved message, named approver, and written release decision for the protected-path changes. | Existing Phase 0 approval record and `docs/BLOCKERS.md` | Signed decision; `npm run guard:phase0` result |
| Production approver and prior build | CVO / Hosting | Name the production approver and provide the last approved production build commit and date. | `docs/handover/PRODUCTION-DEPLOY-RUNBOOK.md` | Source commit and deployment record |
| Legacy AGC retirement | CVO | Decide whether to retire the legacy AGC features; default remains retired. | `LEGACY_AGC_FEATURES` in `src/config/programme.ts` | Written decision; feature-gate tests |
| Subcategory register | CVO | Supply the authoritative list of all 90 subcategories and their approved award mappings. | `SUBCATEGORIES` in `src/config/programme.ts` | Reconciled, approved source list and mapping review |
| Programme access details | CVO | Confirm the programme start time and approved viewing link. | Programme presentation configuration and public metadata | Written source approval and route crawl |
| 2027 page | CVO | Approve whether a 2027 page should exist and provide reviewed copy. | 2027 programme page and sitemap configuration | Approved content review; route crawl |
| Policies | CVO / policy owners | Provide the 11 approved policies with owner, version, effective date, and review date. | Policy pages and policy registry | Signed source documents and publication check |
| Google-only accounts | CVO / DB team | Confirm the Google-only account policy and permitted recovery flow. | Authentication configuration and staging account checks | Anonymous/member/admin staging results |
| Partner logos | CVO / partner owners | Supply approved logos and publication permission for each partner. | Partner media registry | Asset provenance and written permission |
| Regional assignments | CVO | Provide approved regional assignments, if any; none are inferred from ISO country selections. | Participation presentation configuration | Approved mapping source and review |
| School intake | CVO / school-support owner | Confirm intake criteria, verification evidence, and publication approval. | School-support registry | Reviewed intake checklist and fail-closed publication check |
| Media records | CVO / media owner | Approve the publication status, consent, and source for each proposed media record. | Public media registry and private review queue | Consent and source audit |
| Admin-table RLS | DB team | Verify every relation listed in `docs/handover/DB-TEAM-HANDOFF.md`, including `volunteers` and `volunteer_tasks`, through real isolated anonymous/member/admin Data API sessions. | Staging database policies and admin-page operations | Per-relation/per-operation session results; no privileged SQL substitute |
| Database staging and rollback | DB team | Complete the ordered staging-only migration, backup/restore, retirement, and rollback checks. | `docs/handover/DB-TEAM-HANDOFF.md` | Staging run log and verified restore evidence |
| Hosting configuration | Hosting | Confirm the approved host, required environment-variable names, redirect handling, sitemap handling, and exact deployable commit after approvals. | `docs/handover/HOSTING-DEPLOY-NOTES.md` | Build and deployment checklist; no secrets in handoff |
| Nomination QA | Stephen / QA | Run the nomination flow and every CTA check without submitting live-form entries. | `docs/handover/QA-HANDOFF.md` | CTA destinations, screenshots, console/request log, test result |
| Cross-site terminology QA | Rashmi / QA | Review public terminology consistency across the authorized site surfaces and return locale decisions. | `docs/handover/QA-HANDOFF.md` and `LOCALE-REVIEW.md` | Reviewed checklist and locale dispositions |
| Locale review | Locale reviewers | Review the listed non-English keys; correct only after human review and do not machine-translate. | `docs/handover/LOCALE-REVIEW.md` | Key/locale/file disposition and reviewer |
