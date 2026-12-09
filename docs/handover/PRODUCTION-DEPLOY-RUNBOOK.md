# Production deployment runbook

## Go/no-go order

`VITE_OFFLINE_VERIFICATION` is development-only and must NEVER be set in
production. Production builds ignore the flag; use the approved production
environment configuration instead.

1. **CVO:** Supply the decisions listed in `CVO-INPUTS.md`, including the
   approved programme details, policy sources, and named production approver.
2. **Phase 0:** Record the written approval and independent sign-off. Confirm
   the unchanged `npm run guard:phase0` passes. If it fails, stop; do not
   bypass the guard or deploy the verification build.
3. **DB team:** Complete the staging-only sequence in
   `DB-TEAM-HANDOFF.md`: verified backup/restore, approved migrations, disabled
   legacy functions/webhooks, Google-only account check, publishable-key
   confirmation without exposing values, real role-session RLS checks, and
   Support Fund page persistence.
4. **Hosting:** Confirm the exact authorized commit, environment-variable
   names, canonical origin, sitemap/redirect behavior, previous production
   rollback target, and standard build output.
5. **QA:** Stephen returns the nomination/CTA evidence; Rashmi returns
   cross-site terminology and locale review. Require no unexplained public
   crawl hits, non-local requests, or failed critical routes.
6. **Go/no-go owner:** The named approver records a dated GO only after steps
   1–5 have evidence. Otherwise record NO-GO and keep the current production
   release unchanged.
7. **Deploy:** Build the exact approved commit with the standard guarded
   command. Verify health, public routes, redirect status/final URL, metadata,
   sitemap, and absence of unexpected external requests immediately after
   deployment.

## Rollback triggers

Stop or roll back if any of the following occurs:

- the Phase 0 guard or standard build fails;
- the deployed commit differs from the approved commit;
- a protected, authenticated, or admin route becomes publicly reachable;
- any live request reaches an unapproved Supabase, form, payment, or email
  service;
- public text, programme dates, nomination destinations, or structured data
  contradict approved source material;
- redirects, sitemap, login, RLS, Support Fund persistence, or school-support
  publication controls fail their approved checks;
- a payment, ticket, voting, or AGC operation is unexpectedly reachable.

Hosting restores the last approved production build and routing configuration.
The DB team follows the specific rollback for each staging migration and
policy; do not improvise production SQL. Keep legacy voting/payment/webhook
features disabled while investigating. Record the trigger, time, owner, and
verification before a new go/no-go review.
