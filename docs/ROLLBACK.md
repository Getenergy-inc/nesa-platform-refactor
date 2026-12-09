# Rollback

The pre-change feature-branch baseline for this batch is **a1b755d8e803d9062cd61244eba04bef0e6a75f4**. It is a comparison and source rollback point. At approval, record the actual last approved production deployment ID and commit separately. Restore that deployment when production rollback is required.

1. The named production approver owns the rollback decision with the technical coordinator, independent reviewer and affected programme/data owners. Record the trigger, decision, target and time in the release log. Stop public release while source, redirects and data disagree.
2. Restore the previous approved deployment artifact through the hosting provider, including its exact sitemap, redirect rules, robots and static metadata. Restore the prior configuration through approved provider tooling. If a source change is needed, revert the relevant implementation and evidence commits on a review branch. Regenerate the sitemap and route files using the chosen baseline as one set and check caches and canonical URLs.
3. Restore edge versions and scheduler/provider configuration from the reviewed private snapshot if the release changed them. Use the paired pending rollback only for controls actually applied and obtain the data owner's approval. Preserve posted transactions, private research, consent, received enquiries, evidence and correspondence. Toggling application code does not restore database state.
4. Verify canonical routes, permanent redirects, noindex boundaries, the official nomination link, private access, approved email paths, absence of public counters and historical reconciliation. Purge affected caches after approval. Record the post-rollback smoke check and unblock only after written approval.

| Release record | Value |
| --- | --- |
| Last approved production deployment | |
| Last approved production commit | |
| Rollback approver | |
| Decision and time | |
| Validation owner | |
