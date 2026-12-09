# Changelog

## NESA-Africa 2026 corrections

The baseline audit records the pinned source before the presentation updates.

| File | Change |
| --- | --- |
| src/config/programme.ts | Added the approved programme facts, 4 tiers and 22 awards with existing slugs, review vocabulary, status lists and flags. Kept existing public date exports as aliases and reused the canonical nomination close date. |
| src/config/nomination/officialGoogleForm.ts | Read the validated environment override through the shared module and kept the existing form as the default. The embed and existing CTA routing continue to use the adapter. |
| .env.example, src/vite-env.d.ts, docs/ENV-VARIABLES.md | Added and documented the name of the public nomination form setting. |
| src/config/announcements.ts | Used shared constants for the programme date and nomination window. |
| src/config/brandHierarchy.ts | Removed the stale date from the programme comment. Existing consumers use the shared labels. |
| src/config/navigation.ts | Used the compact date label for the programme navigation link. |
| src/config/pageFAQs.ts | Used the programme date constant in the online-programme answer. |
| src/config/sponsorCategories.ts | Used the programme date constant and removed physical table, red-carpet and Lagos copy from the programme partnership description. |
| src/config/schedule.ts | Used the shared date for the 2026 display timeline and award phase. Kept the fallback dates for other editions. |
| src/content/capability2026.ts | Used the shared programme date in the capability statement, date card and online-programme text. |
| src/content/contentBible2026/pathwayPages.ts | Used the shared date in the programme notice. |
| src/data/masterTimeline2026.ts | Used the canonical date for both the recognition milestone and its live coverage. |
| src/data/recognitionJourney2026.ts | Used the canonical date for the programme day's date boundaries. |
| src/features/landing/editorial/GalaBandSection.tsx | Described the countdown target as the programme day while the start time is pending. |
| src/features/landing/editorial/IconGovernanceNote.tsx | Used the programme date in the English fallback for the Icon announcement. |
| src/locales/en/common.json | Made the English programme summary accept the shared date. |
| src/lib/programmeCalendar.ts | Kept calendar export available as an all-day date entry while the time is pending. |
| src/pages/gala/GalaConsolidated.tsx | Used the shared date in programme copy and metadata, and removed the unconfirmed start time from the fallback. |
| src/pages/about/About.tsx | Used the shared date in the programme lede. |
| src/pages/about/AboutCanonicalContent.tsx | Used the shared date in the programme card and removed the duplicate date from its caption. |
| src/pages/about/AboutCycle2026.tsx | Used the shared date in programme stats, the phase window, metadata, FAQs and positioning copy. |
| src/pages/about/AboutSharedBlocks.tsx | Used the compact date in the online-programme card. |
| src/pages/about/Timeline.tsx | Used the shared date in the programme status label. |
| src/pages/awards/AfricaEducationIconRefactored.tsx | Used the compact date in the Icon programme milestone. |
| src/pages/categories/FaithCategoryPage.tsx | Used the shared date in the programme milestone. |
| src/pages/categories/diasporaData.ts | Used the shared date in the programme milestone. |
| src/pages/categories/internationalEducationData.ts | Used the shared date in the programme milestone. |
| src/pages/GFAWzipLinks.tsx | Used the shared date in the programme link description. |
| src/pages/Partners.tsx | Used the shared date in programme copy and metadata. |
| src/pages/region/NigeriaChapterTrack.tsx | Used the shared date in the online-programme notice. |
| src/components/dashboard/AnnouncementsPanel.tsx | Used the shared date in the programme announcement title. |
| src/components/nesa/SupportExperienceSection.tsx | Used the shared date in the programme card. |
| src/config/__tests__/programme.test.ts | Added unit coverage for the catalogue, policy flags, statuses, dates and form URL validation. |
| src/config/__tests__/siteNavigation.test.ts, src/test/gala-countdown.test.ts, src/test/gala-date-2026.test.ts, src/test/lean-framework-2026.test.ts, src/test/online-gala-focus.test.ts, src/test/programme-calendar.test.ts, src/test/timeline-date-validation.test.ts | Updated date and calendar expectations for the approved programme facts. |

The authoritative named subcategory mapping is pending. Legacy eligibility, nomination keys, private research review and the Phase 0 approval mechanism continue to govern their existing workflows. See [open blockers](BLOCKERS.md) for the remaining review and publication decisions.

## Public voting, ticketing and publication cleanup

- Removed legacy public voting and AGC route declarations, stage visibility, navigation and purchase/referral controls. Kept private panel ballot routes and ordinary sponsorship and donation enquiries.
- Routed retired ticket and table aliases to the online programme. Removed frontend ticket order handlers and inventory copy, and updated the programme destination with the approved online notice.
- Removed misleading totals, voting ranks, inferred verification labels and unreleased recipient showcases from the identified public displays. Kept nomination and review data keys intact. The corrected nomination page retains its intake flow.
- Removed known retired translation keys across all 12 locale sets. Used approved notices where reviewed translations were unavailable.
- Replaced preview metadata URLs in unprotected routes using the shared site origin, and synchronized the static HTML and robots entries.
- Updated the nomination notification and public assistant copy, and added the located source documents. Protected changes are proposed as unapplied diffs checked against the worktree.
- Static verification only. Runtime route, access, payment and case-by-case translation QA remain open.
Audit entries marked fixed-pending-QA cite implementation commit 7ef55cbe02a304db0efce4bf8f73b732db610ac9. Protected proposals and deployment-dependent items remain open.

## Public navigation and programme pages

- Applied the 29 October corrections §§2–8 and 15 to the shared header, primary and utility menus, temporary programme notice, footer groups and default metadata. Kept the existing logo and theme.
- Replaced homepage hero and integrity content with the approved copy, listed the approved 2026 programme facts, and linked to the official nomination form and nomination guide.
- Updated About and the host relationship, restored the standalone Vision 2035 page, and displayed the approved warning on the 2028–2030 page. Preserved About disclosures and kept their metadata scoped to their standalone pages.
- Displayed the four tiers and 22 award names on the Awards overview using programme constants and existing tier destinations. Retained the category directory and nomination eligibility mappings.
- Preserved the nomination directory, form integration and routing. Added the approved review notice, nine-step process, required information and privacy wording.
- CVO decision record (29 October addendum §1.5, REQUIREMENTS R-X2). The current implementation brief selects the unpublish option. Both 2027 aliases temporarily redirect to About in the application and hosting rules and are excluded from the sitemap. Publication requires formal approval of the future rules.
- Captured changes to protected governance links in a proposed patch for review.

Audit entries marked fixed-pending-QA cite implementation commit 606b8a1dde24428aa13063d25db3ab7e6542c849.

## Awards catalogue and criteria

- Applied the 29 October corrections §§8–14. The Awards overview, four tier pages and criteria pages use a single 22-award presentation catalogue and the existing nomination registry.
- Added a shareable directory search and filters for tier, geographic scope, participant type and current status. Published-window status comes from canonical nomination dates.
- Used one public template for all four tier pages and 22 award fields. Preserved authorised research source links, nomination keys, and the official form integration. Public criteria pages omit EDI score tables, ranking displays and unsupported scoring thresholds.
- Preserved the legacy Gold-Blue Garnet URLs. CSR redirects to the directory filtered to both CSR awards, Digital Voices to Social Media, and Global Partnerships to International Partnership. The recipients page uses the approved empty state.
- Updated navigation, hosting rules and sitemap to point to the catalogue. Confirm category copy, statuses and redirects in staging when QA is authorised.

Audit entries marked fixed-pending-QA cite implementation commit 9cd37de0735519be0c58825205e79fa8abd31481.

## Nominee publication and programme timeline

- Applied the 29 October corrections §§16–25. The public nominee directory and reusable profile template use the seven controlled statuses and publish only consent-cleared records supplied through the approved list. Existing intake and private review remain separate.
- Added Icon field and pathway pages and regional views using the repository's canonical eight-region registry. Removed combined nominee totals and routed existing profile aliases through the shared publication checks.
- Redirected the old Gold Special Recognition nominee URLs to Influencers Education Impact and its matching fields.
- Restored the controlled timeline with its editorial revision date and made the online programme page canonical for public programme information. Kept the all-day calendar action and the existing permanent ticket redirect. Programme and media enquiries use the existing Contact topics.
- Prepared unapplied judge-readiness and NRC remit patches for protected-path approval.

Audit entries marked fixed-pending-QA cite implementation commit 2f9bacd16c109017f193de3f3e0228239760a3aa.

## Remaining public programme and participation pages

- Updated media, TV, the planned webinar timetable, videos, journal and Education Stories and Updates. Publication-dependent content displays the approved status copy.
- Updated Impact, Ecosystem, Programmes, Movement, Sponsors, Ambassadors and Chapters. The sponsor firewall is prominent. The school-support intake uses its regional form registry and displays the publication placeholder for pending forms.
- Retained Contact validation, consent, spam trap and database-confirmed references. Routed topics and rights requests through the existing enquiry service. Added a library for the 11 policy documents and corrected shared participation and FAQ copy.
- Replaced public signup with invitation-only copy and simplified unauthenticated sign-in. The password reset, post-authentication destination and existing role checks remain in place. Google sign-in was removed from the public login page because its public flow can initiate account creation.
- Added shared volunteer notices and service-state wording. Retired online donations and public merchandise ordering in the route and server code and added an unapplied merchandise write-policy migration for staging.
- Verified TypeScript syntax and local imports, hosting and sitemap entries, and the protected judge FAQ patch by static inspection. The protected patch was never applied. Build, runtime QA, migration execution and network actions were held. Audit rows marked fixed-pending-QA cite implementation commit 2b08e051e7ac37d0c2568bd98b2232b65c6bd078.

## Public release inputs and isolated verification

- Added configured canonical metadata, a curated sitemap input, confirmed redirect inputs and approved online programme destination. Removed award Event schema. Left generated sitemap and redirect outputs for isolated regeneration.
- Added route-level skip navigation and reduced-motion support, removed mobile zoom caps, and improved Contact and login heading associations.
- Updated nomination acknowledgement and consent rendering. Restricted queue dispatch to registered email workflows and stopped simulated migration sends. Documented hosted template and automation ownership.
- Added static legacy detection, Playwright specifications, evidence index, release checklist, rollback and pending database inventory/retirement SQL. Recorded the protected security and arena SEO proposal as an unapplied diff.
- The scripts, specs, generators and SQL were left unrun. Audit entries marked fixed-pending-QA cite implementation commit 10b94a308fa9242dd0641baeb80908e665279ede.
