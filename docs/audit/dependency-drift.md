# Dependency lockfile drift

Compared against the pinned candidate lockfile. package.json was unchanged, every resolved URL uses the public npm registry, and no node_modules directory was created. Direct version changes are listed below. Absent means the previous npm lock had no top-level resolution.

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
