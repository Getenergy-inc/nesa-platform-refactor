# Email facts and evidence requests

Use the requested schedule for every role: reply by **10 December, 18:00
IST**; record the release **go/no-go on 11 December**. No email addresses or
credentials are supplied here. Attach only the listed repository files; do
not attach `.env`, secrets, personal data or production exports.

## CVO

1. Confirm the nomination window, programme details, policy sources, school
   intake criteria, media permissions, 90-subcategory register and 2027-page
   decision. Confirm the named production approver.
2. Record written Phase 0 and content decisions; do not authorize deployment
   by email without an exact commit and evidence record.

**Attach:** `docs/handover/CVO-INPUTS.md`,
`docs/handover/PHASE0-PATCHES.md`, `docs/evidence/status-summary.md`,
`docs/evidence/requirements-traceability.csv`, `docs/BLOCKERS.md`.

**Checks:** Review the exact questions in `CVO-INPUTS.md`; after written
approval, have the authorized reviewer run `npm run guard:phase0` and return
its unmodified result. Do not apply protected patches unless the guard and
approval process permit it.

**Return:** Dated decisions, authoritative source references, named approver,
exact approved commit if applicable, and guard result.

## Database team / Philip

1. Complete staging-only backup/restore, migration and rollback checks.
2. Verify every relation and storage bucket listed in
   `DB-TEAM-HANDOFF.md` with real anonymous/member/admin Data API sessions.
   Include `volunteers` and `volunteer_tasks`; do not promote fixtures or
   substitute privileged SQL.
3. Verify Support Fund persistence through its page, Google-only account
   policy, disabled voting/AGC/ticket/payment operations and webhooks, the
   merchandise migration, and the tracked `.env` publishable-key status
   without copying or printing a value.

**Attach:** `docs/handover/DB-TEAM-HANDOFF.md`,
`docs/handover/EXTERNAL-TODO.md`, `docs/evidence/status-summary.md`.

**Checks:** Use the ordered staging procedure in `DB-TEAM-HANDOFF.md`; return
the role/session matrix per relation and operation, storage-policy results,
Support Fund page result, backup/restore evidence, disabled-operation
inventory and rollback record. No live service or production database.

## Hosting owner

1. Confirm approved host, canonical origin, environment-variable names,
   redirects, sitemap response, previous production rollback target and exact
   deployable commit after all gates pass.
2. Confirm `VITE_OFFLINE_VERIFICATION` is absent from production.

**Attach:** `docs/handover/HOSTING-DEPLOY-NOTES.md`,
`docs/handover/PRODUCTION-DEPLOY-RUNBOOK.md`,
`docs/evidence/metadata-audit.md`,
`docs/evidence/run-logs/verification-build.md`.

**Checks:** Only after approvals, run the standard guarded `npm run build`.
Serve the approved output through the actual isolated host and verify HTTP
redirect status/final URL, sitemap response, canonicals, social tags, route
status and request hosts. Do not deploy the verification-only `dist/`.

**Return:** Host/redirect check results, sitemap and metadata evidence,
approved commit, rollback target and confirmation the offline flag is unset.

## Repository administrator

1. Confirm branch protection, review requirements, admin continuity and
   authorized fork access.
2. Review the final changed-path list against the protected-path list and the
   unchanged Phase 0 guard.

**Attach:** `docs/handover/PHASE0-PATCHES.md`,
`docs/evidence/requirements-traceability.csv`,
`docs/evidence/status-summary.md`, and all eight patch files:
`docs/protected-patches/2026-judge-help-faq.patch`,
`docs/protected-patches/2026-public-judge-readiness.patch`,
`docs/protected-patches/2026-judge-arena-guard-fail-closed.patch`,
`docs/protected-patches/2026-site-standards-links.patch`,
`docs/protected-patches/2026-nrc-public-remit.patch`,
`docs/protected-patches/2026-security-claims-and-arena-origin.patch`,
`docs/protected-patches/2026-legacy-claims-and-seo.patch`,
`docs/protected-patches/2026-unreconciled-jury-display.patch`.

**Checks:** Run `git diff --name-only c1d7f3fe HEAD` and compare against the
guard's protected-path list. Run `npm run guard:phase0` without editing or
bypassing it.

**Return:** Branch/review-setting evidence, changed-path comparison, guard
result and any required repository-admin action.

## Abdulrahman — peer and security review

1. Review the protected proposals for overlap, least privilege and factual
   accuracy; review the Judge Arena lookup-error finding as unconfirmed.
2. Review the source-level metadata, email and route evidence without
   contacting production services.

**Attach:** `docs/handover/PHASE0-PATCHES.md`,
`docs/security/judge-arena-guard-finding.md`, all eight listed
`docs/protected-patches/*.patch` files, `docs/BLOCKERS.md`,
`docs/handover/DB-TEAM-HANDOFF.md`.

**Checks:** Compare `git diff --name-only c1d7f3fe HEAD` with the protected
path list; inspect each patch against its named target; record a written
security/Phase 0 disposition. Do not apply patches or test against live
services.

**Return:** Review comments by patch, finding disposition, security sign-off
or explicit blocker, and required isolated tests.

## Stephen — nomination QA

1. Verify nomination CTA destinations and the form's response/confirmation
   flow using an authorized controlled copy only; do not submit to the live
   form.
2. Run desktop/mobile route and nomination checks in an isolated preview.

**Attach:** `docs/handover/QA-HANDOFF.md`,
`docs/evidence/route-crawl.csv`, `docs/audit/cta-audit.csv`,
`docs/evidence/axe-results.csv`,
`docs/evidence/run-logs/corrections-public-playwright.log`.

**Checks:** Run the focused tests:
`npx vitest run src/test/official-nomination-link.test.ts src/components/nominate/__tests__/GoogleFormDisplay.offline.test.tsx`.
Set `CORRECTIONS_PREVIEW_URL` to the isolated local preview and run
`NODE_OPTIONS="--import=tsx" npx playwright test --config e2e/corrections/playwright.config.ts --grep "public evidence|nominees shows public status without counters|registration is by invitation|skip link moves keyboard focus to main content"`.
Block external requests; do not submit a live form.

**Return:** Test logs, CTA destination report, desktop/mobile screenshots,
route/final URL, console errors and request-host summary.

## Rashmi — cross-site and locale QA

1. Review public terminology against approved English source documents and
   the routed pages.
2. Have qualified human reviewers disposition every queued locale key. Do not
   machine-translate or infer a locale decision from the English crawl.

**Attach:** `docs/handover/QA-HANDOFF.md`,
`docs/handover/LOCALE-REVIEW.md`,
`docs/evidence/route-crawl.csv`,
`docs/evidence/rendered-legacy-findings.csv`,
`docs/evidence/terminology-audit.md`.

**Checks:** Review each key/locale/file in `LOCALE-REVIEW.md`; use
`npm run check:legacy` only in the isolated checkout. No production service
access.

**Return:** Reviewed checklist, source references for proposed edits,
key/locale/file disposition and reviewer, plus screenshots for approved
changes.

## Queen — tracker

1. Record each status, blocker, owner and evidence path from the traceability
   file without converting an external blocker into a code-complete status.
2. Track the response deadline and the 11 December go/no-go decision.

**Attach:** `docs/evidence/requirements-traceability.csv`,
`docs/evidence/status-summary.md`,
`docs/evidence/discrepancy-summary.md`,
`docs/handover/EXTERNAL-TODO.md`.

**Checks:** Reconcile the CSV IDs to E01–E66, B01–B03, C01–C02 and M01–M07;
keep only the permitted status values and preserve the evidence/next-action
fields.

**Return:** Dated tracker export, owner assignments, unresolved blockers and
the written go/no-go record.
