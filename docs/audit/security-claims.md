# Security and privacy claims audit

Repository declarations describe intended implementation. Evidence of operation requires approved QA.

| Claim | Where it appears | Evidence in repo? | Action |
| --- | --- | --- | --- |
| Full or append-only audit logging and complete oversight | `src/data/recognitionJourney2026.ts`, `src/pages/GovernancePage.tsx`, `src/pages/about/Governance.tsx` | Audit event and logging definitions exist. Completeness, append-only behavior and access have incomplete evidence. | Public timeline now uses the approved review steps. Protected governance claims are proposed for qualification in an unapplied patch. |
| Data masking, row-level restrictions and verified compliance | `src/pages/GovernancePage.tsx`, legacy copy in `src/locales/en/pages.json` and `src/locales/ig/pages.json` | SQL policy declarations and guards exist. Production permissions, masking and compliance are unverified. | Keep unsupported claims out of the Policy Library. Review protected copy and cached translations before release. |
| Security and scope of judge access, OTP and audit controls | `src/components/arena/ArenaSeo.tsx`, `src/pages/GovernancePage.tsx` | Role checks and OTP callers exist, with written approval and staging verification pending. | Apply reviewed protected changes only through Phase 0. |
| Contact persistence, receipt and spam controls | `src/services/contactEnquiries.ts`, `src/pages/Contact.tsx` | Form validation, a honeypot and insert result checking are present. Delivery, retention and hosted bot protection are unverified. | Keep the confirmation scoped to persistence. Review delivery, rate limits and authorization. |
| Email delivery and retired template enforcement | `supabase/functions/send-notifications/index.ts`, `supabase/functions/migration-emails/index.ts` | Source allow-list and gated dispatch are present. Hosted jobs and delivery are unverified. | Preserve queue history. Review authorized senders, schedule and stale jobs privately. |
| Restricted upload behavior and role checks | `src/lib/uploadEngine.ts`, `src/pages/Nominate.tsx`, Supabase migrations | Source mentions database errors and contains policy definitions. Private access, scanning, retention and restoration still need evidence. | Keep technical errors out of public security claims and verify control behavior independently. |
| Accessibility conformance | Public route surfaces and release source documents | Static improvements are present. Independent verification is pending. | Describe the implemented changes and leave conformance unclaimed. |

## Static leads for private follow-up

Candidate fixture, example or placeholder locations. Review any actual values privately.

- `src/components/admin/settlement/SettlementInstructionCard.tsx`
- `src/components/nesa/WhyPeopleReturnStrip.tsx`
- `src/data/nominees-2025.ts`
- `src/pages/judges/JudgesDirectory.tsx`
- `src/pages/judge/JudgeHelp.tsx`
- `src/pages/Vacancies.tsx`
- `supabase/functions/seed-nominees/index.ts`
- `src/integrations/supabase/previewAuthStorage.ts`

- src/locales/en/nomination.json
- src/locales/zh/nomination.json
- src/locales/ar/nomination.json
- src/locales/ig/nomination.json
- src/locales/am/nomination.json
- src/locales/hi/nomination.json
- src/pages/shop/Checkout.tsx
- src/pages/auth/ForgotPassword.tsx
- src/pages/nrc/NRCMembers.tsx
- src/pages/admin/AdminContributorsCMS.tsx
- src/pages/eduaid/RebuildRegionalPortal.tsx
- src/pages/NomineeAccept.tsx
- src/components/nominees/RenominateModal.tsx
- src/components/nominee-dashboard/NomineeProfileForm.tsx

The filename-only static search in the scoped text sources did not return matches for private-key headers or common live-key patterns. This does not establish secret-free history or hosted configuration. Independently audit repository history, deployment variables, provider dashboards and generated assets using approved private tooling. Keep secret values and personal data out of evidence files.
