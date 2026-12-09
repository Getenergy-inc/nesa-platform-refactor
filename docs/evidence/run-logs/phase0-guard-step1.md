# Phase 0 guard diagnosis — Step 1

Branch: `feat/nesa-2026-corrections`
HEAD: `86ae5fcb5f8a5aed49088df652c8059ddcf202b9`
Requested baseline: `c1d7f3fe94a60e80f8e155d161c418fb17863ad7`

The read-only guard source selects `origin/main` before `main` on a non-main
branch. In this checkout, `origin/main` resolves to
`878cd628f3e435b7800cc705d5a0a9872675262c`; the three-dot diff therefore
starts at merge-base `6d06b4423daeaf99bff4791361e724d6a7264e51`. The guard
identifies protected paths using exact matches for
`src/pages/GovernancePage.tsx` and `src/pages/Judges.tsx`, plus the prefixes
`src/pages/governance/`, `src/pages/judges/`, `src/pages/judges-arena/`,
`src/pages/nrc/`, `src/components/governance/`, `src/components/judge/`,
`src/components/judges/`, `src/components/nrc/`, and
`src/features/iconJudges/`.

| Comparison | Changed paths | Protected paths |
| --- | ---: | ---: |
| `origin/main...HEAD` (guard default) | 764 | 51 |
| `c1d7f3fe HEAD` (requested two-revision diff) | 360 | 0 |

The default `npm run guard:phase0` was rerun and remains BLOCKED. Its output
lists the 51 protected paths and reports that approval status must be exactly
`APPROVED`, a reviewed evidence-pack version and full cleared recovery commit
are required, the independent security reviewer and independence confirmation
are missing, the evidence reference is missing, and the security sign-off
timestamp is missing.

The 51 paths appear because the guard compares from the older merge-base, while
the requested baseline already contains those protected changes. No protected
patch was created or applied, and no protected file, guard source, Phase 0
record, or shared Git ref was changed. A disposable checkout with no
`origin/main` and a local `main` pinned to the approved baseline is a proposed
diagnostic only; it is not Phase 0 approval or release authorization.
