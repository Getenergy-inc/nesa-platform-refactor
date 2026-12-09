# Dependency lockfile drift

The first table records lockfile drift against the pinned candidate before
the final-pass dependency declarations changed. Its `package.json` comparison
is historical, not the current manifest state. The final-pass pins and
`axe-core` addition are recorded below. Every final resolved URL uses the
public npm registry; no `node_modules` directory was created. Absent means
the previous npm lock had no top-level resolution.

| Package | Declaration | Old npm lock | New npm lock | Major change |
| --- | --- | --- | --- | --- |
| @lovable.dev/cloud-auth-js | dependencies | 0.0.3 | 1.3.0 | Major increase |
| @types/canvas-confetti | dependencies | Absent | 1.9.0 |  |
| canvas-confetti | dependencies | Absent | 1.9.4 |  |
| d3-geo | dependencies | Absent | 3.1.2 |  |
| i18next | dependencies | 25.8.0 | 23.16.8 | Major decrease |
| jspdf | dependencies | 4.0.0 | 4.2.1 |  |
| react-i18next | dependencies | 16.5.3 | 15.7.4 | Major decrease |
| topojson-client | dependencies | Absent | 3.1.0 |  |
| world-atlas | dependencies | Absent | 2.0.2 |  |
| xlsx | dependencies | Absent | 0.18.5 |  |

## Final-pass registry-age review

The final-pass review used npm registry `time` metadata. The current lock resolves
`@lovable.dev/cloud-auth-js` to `1.3.0`, published 13 November 2026; it is older
than the 14-day cutoff. The following newer lock resolutions were published
within 14 days of the review date and were pinned to the newest older versions:

| Package | Previous resolved version and publication date | Pinned version and publication date |
| --- | --- | --- |
| `@playwright/test` | `1.65.2`, 1 December 2026 | `1.65.1`, 13 November 2026 |
| `@testing-library/user-event` | `14.6.14`, 2 December 2026 | `14.6.13`, 18 November 2026 |
| `postgres` | `4.2.0`, 29 November 2026 | `4.1.1`, 11 November 2026 |

`axe-core` `4.14.1` was added as a development dependency; npm registry
metadata dates it 16 November 2026, outside the 14-day window. The lockfile
contains no resolved URLs outside `https://registry.npmjs.org/`. `package.json`
defines no `preinstall`, `install`, or `postinstall` lifecycle scripts.
| @lovable.dev/vite-plugin-dev-server-bridge | devDependencies | Absent | 1.3.3 |  |
| @lovable.dev/vite-plugin-hmr-gate | devDependencies | Absent | 1.8.3 |  |
| @playwright/test | devDependencies | Absent | 1.65.2 |  |
| @testing-library/user-event | devDependencies | Absent | 14.6.14 |  |
| @types/d3-geo | devDependencies | Absent | 3.1.1 |  |
| @types/topojson-client | devDependencies | Absent | 3.1.5 |  |
| drizzle-kit | devDependencies | Absent | 0.31.11 |  |
| drizzle-orm | devDependencies | Absent | 0.45.4 |  |
| postgres | devDependencies | Absent | 4.2.0 |  |
| tsx | devDependencies | Absent | 4.23.15 |  |

The registry publication date was checked for every direct dependency listed
in the drift table, plus `axe-core`. None of the final resolved versions was
published within 14 days of the 9 December 2026 review date.

| Package | Final resolved version | Registry publication date (UTC) |
| --- | ---: | --- |
| `@lovable.dev/cloud-auth-js` | `1.3.0` | 2026-11-13 |
| `@types/canvas-confetti` | `1.9.0` | 2024-12-17 |
| `canvas-confetti` | `1.9.4` | 2025-10-25 |
| `d3-geo` | `3.1.2` | 2026-11-03 |
| `i18next` | `23.16.8` | 2024-11-20 |
| `jspdf` | `4.2.1` | 2026-03-17 |
| `react-i18next` | `15.7.4` | 2025-09-26 |
| `topojson-client` | `3.1.0` | 2019-11-06 |
| `world-atlas` | `2.0.2` | 2019-09-05 |
| `xlsx` | `0.18.5` | 2022-03-24 |
| `@lovable.dev/vite-plugin-dev-server-bridge` | `1.3.3` | 2026-10-13 |
| `@lovable.dev/vite-plugin-hmr-gate` | `1.8.3` | 2026-11-13 |
| `@playwright/test` | `1.65.1` | 2026-11-13 |
| `@testing-library/user-event` | `14.6.13` | 2026-11-18 |
| `@types/d3-geo` | `3.1.1` | 2026-07-31 |
| `@types/topojson-client` | `3.1.5` | 2024-09-16 |
| `drizzle-kit` | `0.31.11` | 2026-09-21 |
| `drizzle-orm` | `0.45.4` | 2026-10-08 |
| `postgres` | `4.1.1` | 2026-11-11 |
| `tsx` | `4.23.15` | 2026-09-20 |
| `axe-core` | `4.14.1` | 2026-11-16 |
