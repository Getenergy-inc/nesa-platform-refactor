# Email template and trigger audit

## Result

This was a static source review only. No email was sent, and no provider,
live database, queued notification or deployed scheduler was contacted.

The nomination acknowledgement renderer requires a submission reference,
received timestamp and consent boolean. It includes the UTC date received,
consent status, next steps, the correction/withdrawal/concern route and the
notice that submission does not confirm identity verification, eligibility,
shortlisting, judging or recognition.

The `send-notifications` dispatcher accepts only
`acceptance_letter`, `nomination_received` and `webinar_confirmation`.
Notification inserts found in the reviewed functions use those names only.
No ticket, payment, voting or AGC email template or notification trigger was
found in the tracked function source. The migration-email `send` endpoint is
currently a 503 publication-pending response. This does not establish the
state of deployed database triggers, scheduler configuration or historical
queued rows; the DB team must verify those in authorized staging.

## Template register

| Name | Path | Purpose | Status |
| --- | --- | --- | --- |
| `nomination_received` | `supabase/functions/send-notifications/index.ts`; queued by `supabase/functions/nominations-submit/index.ts` | Nominator acknowledgement with reference, date, consent, next steps, correction/withdrawal method and no-verification notice. | Required fields validated in code; no delivery test was run. |
| `acceptance_letter` | `supabase/functions/send-notifications/index.ts`; queued by `supabase/functions/nominations-submit/index.ts` and `supabase/functions/nominations/index.ts` | Nominee acceptance/decline invitation. | Allowlisted; no delivery test was run. |
| `webinar_confirmation` | `supabase/functions/send-notifications/index.ts`; queued by `supabase/functions/webinar-register/index.ts` | Webinar registration confirmation. | Allowlisted; no delivery test was run. |
| Direct nominee acceptance invitation | `supabase/functions/send-nominee-acceptance/index.ts` | Admin/NRC-authorized acceptance invitation sent directly through the provider. | Code path is role-gated; deployment and provider state were not tested. |
| NRC invitation | `supabase/functions/nrc-invite/index.ts` | Admin/NRC-authorized invitation to the Nominee Research and Review Corps. | Code path is role-gated; deployment and provider state were not tested. |
| `migration_welcome`, `migration_portal_link` | `supabase/functions/migration-emails/index.ts` | Migration email job labels prepared for imported nominees. | Sending is disabled in code: the `send` handler returns HTTP 503. |

Shared copy and correction-route constants are in
`supabase/functions/_shared/public-email.ts` and
`src/config/nominationReviewNotice.ts`. The dispatcher's service authorization
and allowlist are in `supabase/functions/send-notifications/index.ts`.
