# Judge Arena guard: application-status lookup failure

## Finding

In `src/components/judge/JudgeArenaGuard.tsx`, lines 64–86, a non-admin user who has the `jury` role and a valid, unexpired OTP session proceeds to `setStatus("approved")` when the `judge_applications` status lookup throws. The catch at lines 79–82 logs the error and explicitly allows access. The query also ignores Supabase's returned `error`; if the request resolves with an error and no application data, the approval-status check is skipped and execution likewise reaches `setStatus("approved")`.

This is a fail-open access-control pattern: inability to verify the application's approval status is treated as approval. An absent application row also skips the status check.

## Exploitability conditions and confidence

For this condition to grant access, a user would need to be authenticated, have the `jury` role but not the `admin` role, have a valid unexpired OTP-session row, and reach a route protected by this guard while the application lookup fails or returns no application. Whether an unapproved user can meet those conditions depends on role assignment, OTP issuance and database behavior; this review did not establish that an attacker can obtain the role, satisfy OTP, or cause the lookup failure.

The issue is **unconfirmed** as an exploitable vulnerability. It is **pre-existing**: the same condition and code are present in baseline `c1d7f3fe`; the file is unchanged between that baseline and the current `HEAD`. No live system was contacted or tested.

## Proposed remediation

The un-applied patch at `docs/protected-patches/2026-judge-arena-guard-fail-closed.patch` checks the query's returned error, handles thrown errors by switching to a retry state, and treats a missing application row as unapproved. The retry state denies route rendering and presents a retry message. Apply only after the required Phase 0 approval, then run focused tests with isolated fixtures and review the protected-path guard result. Do not test this against a live system.
