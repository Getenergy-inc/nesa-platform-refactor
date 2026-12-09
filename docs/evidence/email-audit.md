# Email source and delivery audit

| Workflow | Repository source | State |
| --- | --- | --- |
| Award nomination acknowledgement | `nominations-submit`, `send-notifications` | Uses the persisted submission reference and date, explicitly states nominator consent, lists the next review steps and links to the corrections and withdrawal route. Old queue rows missing persisted fields require reconciliation. The official Google Form acknowledgement lives outside this repository. |
| Nominee consent | `nominations`, `nominations-submit`, `send-notifications`, `send-nominee-acceptance` | Existing accept/decline paths remain available. The reviewed notice describes review and consent without promising publication. |
| Evidence request | Protected research workflow and Contact evidence topic | Under review—publication pending. Supply approved template, evidence channel and sender. Do not ask people to send passports or private identity documents through ordinary email. |
| Contact acknowledgement | `src/services/contactEnquiries.ts`, `src/pages/Contact.tsx` | The existing form shows a receipt reference only after persistence. No approved outbound delivery registration or monitored recipient was established. |
| Password reset and OTP | `src/pages/auth/ForgotPassword.tsx`, `src/pages/auth/OTPVerification.tsx`, protected workspace authentication | Supabase Auth owns delivery. The recovery file in `supabase/templates` is an unregistered draft. Supply the approved hosted template and verify the recovery origin, link expiry and account handling in isolation. |
| Programme updates | `src/pages/gala/GalaConsolidated.tsx`, Contact programme topic | Under review—publication pending. The existing Contact route takes update enquiries. No unsolicited mailing automation was added. |
| Webinar confirmation | `webinar-register` and `send-notifications` | Kept the saved-registration confirmation path for authorized webinars. Review event availability, accessibility and provider settings. |
| Legacy migration communications | `migration-emails` | Placeholder processing can no longer record delivery as sent. Review the historical queue and provide a verified sender before reactivation. |
| Invitations | `nrc-invite`, protected workspace routes | Review with Phase 0 owners. Preserve existing authorization and token flows. |
| Voting, ticket and payment notices | Dispatcher, registered notification writers and historical jobs | Unknown templates are excluded from dispatch. No explicit active repository template or writer for confirmation of a vote or ticket was identified. Review hosted job, Auth and provider templates independently. |

No mail, form, provider or live service was contacted.
