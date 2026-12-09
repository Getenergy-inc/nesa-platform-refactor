# Isolated verification build

- **Purpose:** Verification only. This build is not approved for deployment.
- **Phase 0:** The guard remains unsatisfied; the standard `npm run build` remains blocked. The guard was not edited or bypassed.
- **Final guard rerun:** `npm run guard:phase0` exited 1 and continued to list 51 protected paths. The guard selects `origin/main` (`878cd628f3e435b7800cc705d5a0a9872675262c`) and diffs from merge-base `6d06b4423daeaf99bff4791361e724d6a7264e51`; the requested `c1d7f3fe` comparison has no protected-path intersection. The approval and independent security sign-off requirements remain unmet. See `phase0-guard-final.log` and `phase0-guard-step1.md`.
- **Commands:** `npx tsx scripts/generate-sitemap.ts`, `npx tsx scripts/generate-redirects.ts`, then `npx vite build`.
- **Result:** Sitemap and redirects generated; Vite production build completed successfully in the network-isolated namespace.
- **Environment:** An ignored `.env.local` supplied the required dummy Supabase values. Values were not printed; tracked `.env` values were not inspected. Production and development mode environment checks confirmed the dummy configuration was effective.
- **Network:** The build ran with external network access disabled. The preview crawl recorded zero non-local request attempts. Failed data requests were to the local dummy endpoint only.
- **Data-dependent states:** No live records were queried. The public nominees view showed its approved empty state; backend-dependent widgets/pages rendered without live records against the unavailable dummy endpoint. These local request failures are recorded in `docs/evidence/route-crawl.csv` and are expected for this offline run.
- **Output:** `dist/` is a verification artifact only. Do not deploy it or treat it as a production build.

The standard build can be reconsidered only after the required Phase 0 approval and the unchanged guard passes.
