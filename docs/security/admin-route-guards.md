# Admin route authorization

## Routes changed

The following `/admin` route paths now use `ProtectedRoute` with
`requiredRoles={["admin"]}` at the route boundary:

`/admin`, `/admin/orders`, `/admin/impact`, `/admin/nominee-images`,
`/admin/nominee-media`, `/admin/nominee-profiles`, `/admin/voting`,
`/admin/rebuild`, `/admin/edx`, `/admin/contributor-photos`,
`/admin/contributors`, `/admin/volunteers`, `/admin/recruitment`,
`/admin/ngo-review`, `/admin/research-staging`, `/admin/subcategories`,
`/admin/gallery`, `/admin/icon-migration`, `/admin/icon-portrait-gaps`,
`/admin/bulk-import`, `/admin/youtube-pipeline`, and `/admin/bulk-seed`.

Both existing `/admin/nominee-media` route declarations are guarded. The
already guarded `/admin/contact-enquiries` route is unchanged. The nested
`/admin/icon-jury` routes remain protected by their existing
`IconJudgeGate requireModerator` gate.

## Before and after

- **Before:** Most admin routes relied only on page-level checks, or had no
  route-level role check. In particular, `/admin/volunteers` accepted any
  signed-in user, and its volunteer/task queries ran on mount before the
  component checked authentication.
- **After:** Admin routes require the existing `ProtectedRoute` to verify the
  admin role. `AdminVolunteersCMS` also waits for a successful admin-role
  lookup before issuing queries and redirects missing or unverified roles.
- **Test:** `src/pages/admin/__tests__/AdminVolunteersCMS.guard.test.tsx`
  verifies a signed-in non-admin is redirected and that neither protected
  route nor direct component rendering starts a Supabase query.

## Backend authorization

Frontend route guards are not a substitute for database authorization. The DB
team must verify row-level security for the `volunteers` and `volunteer_tasks`
tables, including SELECT and UPDATE permissions for anonymous, member, and
admin roles, using real isolated Data API sessions. See
`docs/handover/DB-TEAM-HANDOFF.md`.
