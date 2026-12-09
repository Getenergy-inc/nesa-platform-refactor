# Baseline test and lint results

Baseline commit: `c1d7f3fe94a60e80f8e155d161c418fb17863ad7`

The baseline source was checked in the detached `/tmp/nesa-baseline` worktree
with ignored dummy `.env.local` overrides and network access disabled. The
baseline lockfile's exact `npm ci --offline --ignore-scripts` could not
complete because the required `@lovable.dev/cloud-auth-js` package was absent
from the local cache. The existing workspace dependencies were therefore
linked for the test/lint run; counts below are source-baseline results with
that dependency caveat, not a fully reproducible lockfile install. No live
service was contacted.

| Check | Result |
| --- | --- |
| `npm test -- --reporter=dot --maxWorkers=1 --minWorkers=1` | 583 passed, 21 failed (604 total; 45 passed files, 6 failed files); exit 1 |
| `npm run lint -- --format json` | 382 errors, 102 warnings across 1,428 files; exit 1 |

Tests ran serially to avoid resource-related worker exits in the isolated
namespace. A first run against the baseline worktree's symlinked dependency
path was invalid and exited before collecting tests; it was not counted.
