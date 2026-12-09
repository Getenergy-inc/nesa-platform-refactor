# CVO inputs and decisions

No separate CVO email was present in the repository evidence reviewed for this
handoff. This list reflects only the requested decision topics; it does not
invent missing policy, names, dates, URLs, or category mappings.

| Decision | Current state |
| --- | --- |
| Phase 0 message and sign-off | Pending written message, named approver, and sign-off. The guard remains blocked. |
| Production approver | Pending named owner. |
| Last production build commit/date | Pending authoritative deployment record. |
| AGC retirement | **decision pending: retire (default)**. `LEGACY_AGC_FEATURES` remains false; no legacy feature is deleted. |
| 90 subcategories | Count is retained, but the authoritative names and mappings are not present in the current `SUBCATEGORIES` list. CVO must supply the complete approved source; no names are inferred. |
| Programme start time and viewing link | Pending approved time and link. The existing date is not a confirmed start time or viewing destination. |
| 2027 page | Pending decision and reviewed copy. |
| 11 policies | Pending the 11 authoritative policies and publication metadata. |
| Google-only accounts | Pending policy confirmation and DB staging verification. |
| Partner logos | Pending approved assets and publication permissions. |
| Regional assignments | Pending an authoritative mapping, if assignments are intended. ISO country choices do not imply programme-region assignment. |
| School intake | Pending criteria, verification evidence, and explicit publication approval. School support remains fail-closed. |
| Media records | Pending source, consent, and publication approval for each record. |

## Legacy routes (default retired)

The following legacy wallet, commerce, claim, top-up, sponsor, OLC, rebuild,
and admin finance/AGC routes are gated by `LEGACY_AGC_FEATURES=false`. Their
existing code is retained. Routes redirect to `/` while the flag is false;
the public sponsors directory remains available. This is a reversible default,
not a claim that CVO has made the final retirement decision.

| Route family | Replacement while disabled |
| --- | --- |
| `/wallet`, `/dashboard/wallet`, `/wallet/gfawzip`, `/payments/gfawzip`, `/getfinance`, `/gfawzip-wallet` | `/` |
| `/wallet/top-up`, `/wallet/topup`, `/top-up`, `/topup` | `/` |
| `/shop`, `/shop/cart`, `/shop/checkout`, `/shop/bulk-orders`, `/shop/orders/:id`, `/shop/:slug` | `/` |
| `/merchandise`, `/merch`, `/store`, `/buy-merchandise`, `/shop-now`, `/cart`, `/checkout`, `/bulk-orders` | `/` |
| `/claim-profile`, `/education-enablers/claim-profile`, `/education-enablers/submit-evidence`, `/education-enablers/verification` | `/` |
| `/sponsor`, `/sponsor/:slug`, `/sponsorship`, `/sponsorship-packages`, `/sponsor/packages`, `/sponsors/:slug`, `/become-a-sponsor`, `/become-sponsor` | `/` or `/sponsors` for the existing alias routes |
| `/olc/*` | `/` |
| `/rebuild`, `/rebuild-my-school`, `/impact/rebuild-my-school-africa` | `/` |
| `/admin/orders`, `/admin/rebuild`, `/admin/edx`, `/admin/finance`, `/admin/agc`, `/admin/transactions` | `/` |

The exact canonical route declarations and legacy-prefix matching remain in
`src/App.tsx` and `src/config/publicRoutePaths.ts`; this table is a decision
handoff, not an exhaustive route implementation.

## NEEDS-CVO: confirm nomination window

The shared value in `src/config/nominationWindows2026.ts` is
9 November 2026–31 March 2027. Do not change these dates until the CVO confirms
the approved window. Current routed surfaces that reference the value:

| Route | File | Wording |
| --- | --- | --- |
| `/nominate` | `src/pages/nominate/NominateHub2026.tsx` | “Public Nominations Open [window] · Nomination is free” |
| `/about/nesa-africa-2026` | `src/pages/about/AboutCycle2026.tsx` | FAQ and two cycle phase windows show the full range. |
| `/events`, `/upcoming-events` | `src/components/nesa/UpcomingEventsSection.tsx` | The full range appears in the upcoming-events section. |
| `/nominees` | `src/pages/nominees/NomineesHubPage.tsx` | “NOMINATIONS OPEN [opening date] · NESA-AFRICA 2026” |
| `/guidelines/nominators` | `src/pages/nominate/NominateHub2026.tsx` | Redirect/alias surface renders the same full-window nomination notice as `/nominate`. |

`/timeline` uses a controlled schedule with no full nomination-window range.
The date-bearing page components `src/pages/awards/InfluencerImpact2026.tsx`,
`src/pages/awards/AfricaEducationIconRefactored.tsx`,
`src/pages/about/Timeline.tsx`, and
`src/components/nesa/PublicNominationsNotice.tsx` are not mounted by the
current routed surfaces or did not appear in the rendered public crawl. The
legacy `/programs/nesa-africa` surface redirects to `/`; it is not an active
rendered instance. Keep these source references under review if routing
changes. The values in code are not CVO approval.
