# Open blockers

BLOCKER: Obtain the authoritative list of 90 named subcategories mapped to the 22 approved awards. The available registries disagree in scope and categorization and include legacy pathways and generated regional variants. Keep the baseline count and leave the approved-list export empty pending reconciliation. Existing nominations, eligibility and private research review stay on their current keys.

BLOCKER: Phase 0 approval is recorded as BLOCKED. Independent security sign-off and exact written approval must be recorded through the existing protected process. Governance changes require approved roles, decisions, complaints, recusal and publication controls. Judges and judges-arena changes require the approved nine-judge scope, eligibility-gated dossiers and verified public roster/status copy. NRC changes require the approved public 27-member corps explanation, ethics, data handling, eligibility handoff and a public route that preserves the private workspace. On `feat/nesa-2026-corrections`, the default guard selects `origin/main` (`878cd628f3e435b7800cc705d5a0a9872675262c`) and its three-dot diff begins at merge-base `6d06b4423daeaf99bff4791361e724d6a7264e51`; this reports 51 protected paths. The requested `c1d7f3fe`-to-HEAD comparison has 360 changed paths and no protected paths, so those 51 changes predate that baseline. The default guard still fails because the inherited changes are outside the requested comparison and the approval record remains blocked. Do not alter the shared `origin/main` ref or treat a different comparison base as approval. A proposed non-shared diagnostic is a disposable checkout with `origin/main` absent and local `main` pinned to the approved `c1d7f3fe` baseline; review the resulting path set before any separately authorized build or release.

BLOCKER: Review the un-applied fail-closed proposal in `docs/protected-patches/2026-judge-arena-guard-fail-closed.patch` for `src/components/judge/JudgeArenaGuard.tsx`. An authenticated non-admin jury user with a valid OTP session can reach the approved state when the judge-application lookup fails or returns no row; this is unconfirmed and pre-existing in `c1d7f3fe`. See `docs/security/judge-arena-guard-finding.md`. Do not apply or test against a live system; require Phase 0 approval and focused isolated verification.

BLOCKER: Have the owner confirm the single production nomination URL, set VITE_NOMINATION_FORM_URL and verify the redirects, guide, embed, accessible fallback and submission/confirmation flow in an authorized environment. The branch keeps the existing repository form as its compatibility fallback. The form and live site were not contacted.

BLOCKER: Confirm the programme start time, approved viewing link and approved controlled timeline before scheduling or publishing. Keep the approved online date and use the existing calendar-day cutoff for countdowns. Review remaining translated schedule strings and future-year content with their owners.

BLOCKER: Obtain approved contact details, policy documents and ownership/review metadata, routing decisions for the static discrepancies, and evidence of disabled ticket/payment and confirmation-email flows before release. The baseline audit identifies source locations and cannot verify runtime behavior, mailbox delivery, access permissions, or historical transaction handling.

BLOCKER: Verify that any public nominee status and profiles are supported by consent, source evidence and authorized publication. Staged research candidates and source claims remain private.

BLOCKER: Run approved checks in an isolated environment after the execution hold is lifted. GitHub Actions are disabled on this branch and runtime/build verification remains open.

BLOCKER: Reconcile the remaining legacy timeline and award copy before release. The unresolved files include src/config/awards/tierCluster.ts, src/config/awards/subpageStory2026.ts, src/pages/awards/Winners.tsx and src/components/influencer-impact/ProjectTimelineSection.tsx. Their outdated dates occur alongside unconfirmed eligibility, outcome, sequence or venue claims.

BLOCKER: Review and approve the protected-site diffs in docs/protected-patches/2026-legacy-claims-and-seo.patch and docs/protected-patches/2026-unreconciled-jury-display.patch. The judge canonicals, private arena metadata, governance claims, NRC wording and jury display remain pending in source.

BLOCKER: Obtain approved localized replacements for the legacy strings removed across am, ar, fr, ha, hi, ig, pt, sw, yo, zh and zu. Shared English approved notices and publication placeholders remain where equivalent translated wording has not been reviewed.

BLOCKER: Reconcile public records to the seven approved nomination stages from authoritative state and consent evidence before exposing any inferred publication labels, per-stage totals or recipient names.

BLOCKER: Review runtime redirects, residual route and content cases, cached SEO, database-driven content, legacy API enforcement, transactional automations and historical payment handling in an authorized environment. Static frontend retirement does not establish production backend or email configuration.

BLOCKER: Supply approved Accessibility, Consent, Safeguarding and Complaints and corrections pages or destinations for the new public navigation and footer. The affected items display the approved publication placeholder.

BLOCKER: Supply authorised Vision 2035 figures, milestones and the approved downloadable strategy document. The public page shows the approved strategic pillars and publication placeholder.

BLOCKER: Record formal CVO approval of the proposed 2027–2028 rules before restoring the unpublished 2027 page.

BLOCKER: Review docs/protected-patches/2026-site-standards-links.patch and remaining legacy NRC language in the protected governance content before applying approved changes.

BLOCKER: Confirm the publication list for partner logos and approved localized copy for the public navigation and programme pages. The updated sections use the approved English source.

BLOCKER: Complete staging keyboard, responsive, metadata and nomination-link QA for the corrected public routes. Verify the redirects at the hosting layer and the configured form destination in the authorised QA environment.

BLOCKER: Review src/pages/categories/christianEducationData.ts ediTable for publication approval. Christian Education criteria render the approved neutral impact wording and omit the table.

BLOCKER: Review src/pages/categories/islamicEducationData.ts ediTable for publication approval. Islamic Education criteria render the approved neutral impact wording and omit the table.

BLOCKER: Supply authorised award-level Research in progress and Judging in progress statuses. The directory currently displays status from the canonical nomination window.

BLOCKER: Supply an approved Gold-Blue Garnet parent introduction and geopolitical-zone and state methodology for the Nigerian leadership and policy awards. The criteria pages use the approved outcome criteria and existing participant types.

BLOCKER: Reconcile authoritative names and intake mappings for the 90 subcategories. The 22-award public catalogue omits unapproved subcategory lists and keeps existing nomination keys.

BLOCKER: Verify the award filters, deep links, host and client redirect parity, metadata and one official form destination in staging. Review remaining legacy research, nominee and deeper taxonomy surfaces before republishing any candidate or assessment records.

BLOCKER: Supply the approved public nominee publication list with consent, controlled status, country and recorded region, pathway and award field, revision dates and publishable evidence. The directory, Icon and regional pages, and legacy profile aliases display the authorised empty state until those records are available.

BLOCKER: Confirm and reconcile recorded region assignments before populating nominee pages. The eight regional pages use src/config/regions/africaRegions.ts, including Sahel, Horn of Africa and Indian Ocean Islands; no regional membership was inferred from nationality.

BLOCKER: Approve and apply docs/protected-patches/2026-public-judge-readiness.patch before public roster publication. Written acceptance, conflict declaration, assignment, calibration and tested limited access remain unverified.

BLOCKER: Approve and apply docs/protected-patches/2026-nrc-public-remit.patch to publish the corrected NRC remit and alternate public URL. The existing private NRC routes remain in use.

BLOCKER: Supply approved programme access and media records, and confirm any programme update registration or delivery mechanism. The page uses the existing Contact enquiry topic for update requests and displays the publication placeholder for broadcast details.

BLOCKER: Verify the directory filters, regional and profile deep links, timeline, alias redirects, programme enquiries and ticket retirement in authorised staging QA. Review other legacy discovery surfaces against the publication checklist.

BLOCKER: Supply authorised TV and webinar statuses, confirmed times and time zones, speakers, registration and viewing URLs, publication rights, descriptions, transcripts/captions and accessibility details. Supply approved press resources, journal and stories records with author, date, sources, consent, sponsored-material disclosures and publication decisions, plus editorial/correction policy and story selection methodology.

BLOCKER: Supply approved impact measurements with dates and sources, approved programme status and geographic scope, sponsor records and permissions, written ambassador appointments and territories, chapter formation and reporting terms, and published volunteer dates, supervision, assessment and data access terms. Public pages use the available source copy and publication placeholders.

BLOCKER: Supply approved regional EduAid-Africa school intake form destinations, school-specific privacy notice and eligibility and status rules. The regional selector displays the publication placeholder until a separate intake form is active.

BLOCKER: Provide the 11 approved policy documents with owner, effective date, version and review dates. Confirm Contact topic ownership, safeguarding and complaints handling, spam protection, acknowledgement, delivery and monitored mailboxes in authorised QA.

BLOCKER: Verify hosted invitation-only account creation, secure invitation and password-reset handling, and approved recovery for existing Google-only accounts. Confirm hosted signup settings against the existing nomination and protected onboarding flows.

BLOCKER: Verify donation initiation denial, commerce redirect behavior, edge deployment and database policy effects in authorised staging, including retained historical payment, refund and reconciliation handling. Supply approved giving and commerce terms before reopening payments.

BLOCKER: Review docs/protected-patches/2026-judge-help-faq.patch before changing the protected Judges Arena help scoring FAQ.

BLOCKER: Complete staging review of affected routes, metadata, contact and correction submissions, responsive layouts, accessibility, FAQ variants, translated copy and hosting redirects. Legacy sponsorship-package pages and archived content outside the corrected route set still require review for physical-event copy. Push remains pending under the no-network instruction.

BLOCKER: Regenerate sitemap and hosting redirects in the authorised isolated release environment. Resolve stale audit destinations, including legacy participation aliases whose destinations disagree with current declarations. The addendum gives a generic 410 rule and names no specific 410 route. Obtain written decisions on permanent removals and any legacy public URLs to keep indexable.

BLOCKER: Check the official Google Form acknowledgement and hosted Auth, Contact, evidence-request, consent, programme-update and payment/provider templates and triggers. Approve the missing wording and sender settings, reconcile queued historic receipts lacking persisted fields, and confirm service-authenticated scheduling before enabling email.

BLOCKER: Review docs/protected-patches/2026-security-claims-and-arena-origin.patch with the existing protected diffs for overlapping arena metadata and governance claims before applying a single approved protected update.

BLOCKER: Review and approve docs/DB-HANDOFF.md and the NOT_APPLIED drafts before any database or provider action. Confirm live-only grants, webhook and scheduler inventory and historic reconciliation in authorised staging.

BLOCKER: Run the written legacy scanner, route specs and metadata/accessibility checks in the authorised isolated preview. Remaining legacy source copy, placeholders, protected metadata, localized content, archived assets and stale route-inventory rows can still fail inspection. No desktop/mobile screenshots or runtime assertions have been recorded. Push is pending under the no-network instruction.
