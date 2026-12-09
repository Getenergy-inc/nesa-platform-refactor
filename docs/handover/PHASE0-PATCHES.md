# Phase 0 patches

## Judge Arena guard fails open on application-status lookup error

- **Patch:** `docs/protected-patches/2026-judge-arena-guard-fail-closed.patch`
- **What:** Deny protected-route rendering when the judge-application lookup returns an error or throws, present a retry message, and treat a missing application row as unapproved.
- **Why:** The existing guard can set the user status to approved when it cannot verify application approval. The finding is unconfirmed and pre-existing in baseline `c1d7f3fe`; see `docs/security/judge-arena-guard-finding.md`.
- **Protected path:** `src/components/judge/JudgeArenaGuard.tsx`. The patch is documentation only and has not been applied.
- **Apply command after written Phase 0 approval:** `git apply docs/protected-patches/2026-judge-arena-guard-fail-closed.patch`
- **Tests to rerun after approval:** Focused isolated tests for returned query errors, thrown lookup errors, missing applications, pending applications, approved applications, OTP-required users, and authorized admins; then run the Phase 0 guard and review the protected path set. Do not use live services.
- **Condition:** Written Phase 0 approval and security review; never apply this patch based solely on the finding record.
