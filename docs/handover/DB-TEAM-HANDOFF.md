# DB team handoff

## Admin data authorization

Verify row-level security for `volunteers` and `volunteer_tasks`. Check
SELECT and UPDATE access through real anonymous, member, and admin Data API
sessions using an isolated staging project and synthetic records. Do not use
privileged SQL or promote fixture users to substitute for the role under test.
Confirm anonymous and non-admin sessions cannot read or modify admin-managed
records, and that an admin session has only the intended access. Record policy
names, results, and rollback steps in the staging handoff.
