# DB team handoff

Use an isolated staging project and synthetic data only. Do not run these
steps against production or use privileged SQL to simulate an application
role. No credentials or project secrets belong in this handoff.

## Ordered staging procedure

1. **Confirm scope and maintenance controls.** Identify the approved migration
   set, account policy, and rollback owner. Do not change production.
2. **Back up and prove restore.** Take a staging backup, restore it into a
   disposable isolated database, and verify schema, expected row counts, and
   application connectivity before migration. Keep the backup/restore log.
3. **Prepare staging.** Create or select an isolated staging project, use
   synthetic records, and confirm the application is configured only for that
   staging endpoint.
4. **Apply pending SQL on staging only.** Review each approved `*_pending.sql`
   file, apply it in a transaction where supported, and record the migration
   name and result. Do not apply pending SQL to production.
5. **Disable legacy operations.** Disable voting, AGC, ticket, and payment
   functions plus their webhooks and scheduled jobs in staging. Verify no
   frontend action can trigger them while `LEGACY_AGC_FEATURES=false`.
6. **Run the merchandise migration.** Apply only the reviewed merchandise
   migration in staging. Confirm the legacy checkout, orders, and inventory
   paths remain disabled and document any data-retention requirement.
7. **Verify Google-only accounts.** Test the approved sign-in and recovery
   policy with synthetic accounts. Do not promote fixture users or alter
   stored roles to make a test pass.
8. **Confirm the tracked public key safely.** The site team must confirm the
   tracked `.env` uses a publishable/public key and not a service-role key.
   Do not copy, print, or place any `.env` value in logs or this handoff. If
   its status is uncertain, block deployment.
9. **Verify access rules through real application sessions.** Use real
   anonymous, member, and admin Data API sessions against staging for each
   relevant table. Record the role, operation, expected result, and observed
   result. Do not substitute privileged SQL, direct database inspection, or
   fixture-user promotion for a role test.
10. **Verify Support Fund persistence through the page.** With approved
    synthetic staging data, exercise the Support Fund page and confirm
    persistence through its application flow. Do not use privileged SQL as a
    substitute. Do not connect this path to public participation interests.
11. **Return evidence.** Supply the migration list, backup/restore proof,
    staging-only confirmation, role/session matrix, webhook/function status,
    Support Fund page result, and rollback record to the site team.

## Admin data authorization

The admin UI touches the following database relations. Review the current
admin-page queries before each staging run and test every operation that the
page actually performs; do not infer permissions from the route guard alone.

| Area | Relations (34 total) |
| --- | --- |
| Nomination and review | `categories`, `subcategories`, `nominees`, `nominations`, `nomination_intake`, `nomination_funnel_events`, `seasons`, `v_nominee_media_review`, `nominee_media_sourcing`, `nominee_media` |
| Finance and legacy administration | `orders`, `wallet_ledger_entries`, `revenue_splits`, `disbursement_runs`, `stage_config`, `audit_logs` |
| Volunteer and recruitment | `volunteers`, `volunteer_tasks`, `recruitment_vacancy_categories`, `recruitment_applicants` |
| Media, research and contributors | `pathway_cards`, `contributor_photos`, `contributor_entries`, `import_review_queue`, `gallery_media`, `gallery_collections` |
| Other admin records | `chapters`, `referral_events`, `referrals`, `profiles`, `rebuild_nominations`, `rebuild_schools`, `rebuild_winners`, `contact_enquiries` |

For **every relation above**, record the exact SELECT/INSERT/UPDATE/DELETE
operation used by its admin page and verify allowed and denied outcomes with
real anonymous, member and admin Data API sessions on isolated staging with
synthetic records. In particular, verify SELECT and UPDATE on `volunteers`
and `volunteer_tasks`; confirm anonymous and non-admin sessions cannot read
or modify admin-managed records and admin sessions receive only the intended
access. Record policy names, session role and observed result. Never use
privileged SQL, direct database inspection or fixture-user promotion as a
substitute for a role test. Frontend route guards are not backend policies.

Also test the admin storage paths used for `gallery-media` and
`nominee-media` with the same role boundaries. Confirm the Support Fund page
persists approved synthetic data through its user-facing application flow;
do not connect public participation interests to money or voting.

## Rollback matrix

| Change | Rollback |
| --- | --- |
| Pending SQL migration | Use the reviewed down migration if one exists; otherwise restore the verified pre-migration backup into a clean staging project. Never improvise destructive SQL. |
| Voting/AGC/ticket/payment functions and webhooks | Keep them disabled; if a staging change causes unexpected behavior, restore the recorded staging configuration and leave public features disabled. |
| Merchandise migration | Disable the related staging functions, then use its reviewed rollback or restore the pre-migration staging backup. |
| Account policy | Restore the prior staging auth configuration and synthetic test accounts; do not broaden production sign-in. |
| RLS policy | Revert the exact staging policy migration, then re-run anonymous/member/admin session checks before any further use. |
| Support Fund page persistence | Disable the staging page flow and restore the prior staging schema/configuration; do not use SQL writes to simulate the page. |
| Tracked `.env` key validation | Block the release and request authorized key rotation/configuration review; never paste values into an issue or log. |

## Evidence required before go/no-go

Provide a verified restore, staging migration results, disabled-operation
evidence, merchandise rollback evidence, Google-only account results,
publishable-key confirmation without values, per-table role tests, Support Fund
page persistence results, and rollback contacts. Production changes require a
separate approved runbook and authorization.
