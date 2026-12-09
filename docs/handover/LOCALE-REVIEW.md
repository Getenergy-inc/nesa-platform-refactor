# Locale review queue

The repository has 11 non-English locale directories, including `zh`. The
English public crawl does not establish what is rendered in other locales.
The rows below are source-code matches to `PROHIBITED_TERMS`, not a claim that
each key is currently rendered. No locale strings were machine-translated or
changed in this pass. Review with a qualified human; reroute/remove a key only
when its rendering status is established.

The final offline English crawl recorded 104 public routes, zero rendered
prohibited-term findings and zero non-local request attempts. It did not
exercise non-English routes or validate their translations; see
`docs/evidence/route-crawl.csv` and `docs/evidence/legacy-term-report.md`.

| Key | Locale | File | Term requiring review |
| --- | --- | --- | --- |
| `auth.register.referralBonus` | am | `src/locales/am/pages.json` | AGC |
| `landing.finalCTA.description` | am | `src/locales/am/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | am | `src/locales/am/pages.json` | AGC |
| `auth.register.referralBonus` | ar | `src/locales/ar/pages.json` | AGC |
| `landing.finalCTA.description` | ar | `src/locales/ar/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | ar | `src/locales/ar/pages.json` | AGC |
| `landing.trophyHero.valueProposition` | ar | `src/locales/ar/pages.json` | AGC |
| `auth.register.referralBonus` | fr | `src/locales/fr/pages.json` | AGC |
| `landing.finalCTA.description` | fr | `src/locales/fr/pages.json` | AGC |
| `landing.nominationPath.paths.blueGarnetGold.description` | fr | `src/locales/fr/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | fr | `src/locales/fr/pages.json` | AGC |
| `landing.trophyHero.valueProposition` | fr | `src/locales/fr/pages.json` | AGC |
| `media.meta.description` | fr | `src/locales/fr/pages.json` | gala |
| `auth.register.referralBonus` | ha | `src/locales/ha/pages.json` | AGC |
| `landing.finalCTA.description` | ha | `src/locales/ha/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | ha | `src/locales/ha/pages.json` | AGC |
| `landing.trophyHero.valueProposition` | ha | `src/locales/ha/pages.json` | AGC |
| `auth.register.referralBonus` | hi | `src/locales/hi/pages.json` | AGC |
| `landing.finalCTA.description` | hi | `src/locales/hi/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | hi | `src/locales/hi/pages.json` | AGC |
| `landing.trophyHero.valueProposition` | hi | `src/locales/hi/pages.json` | AGC |
| `auth.register.referralBonus` | ig | `src/locales/ig/pages.json` | AGC |
| `landing.keyDates.blueGarnetGala` | ig | `src/locales/ig/pages.json` | gala |
| `landing.nominationPath.paths.platinum.features[1]` | ig | `src/locales/ig/pages.json` | public voting |
| `media.meta.description` | ig | `src/locales/ig/pages.json` | gala |
| `nominationPaths.paths.platinum.features[1]` | ig | `src/locales/ig/pages.json` | public voting |
| `seo.landing.ogDescription` | ig | `src/locales/ig/pages.json` | AGC |
| `seo.nesaAfrica.ogDescription` | ig | `src/locales/ig/pages.json` | AGC |
| `auth.register.referralBonus` | pt | `src/locales/pt/pages.json` | AGC |
| `landing.finalCTA.description` | pt | `src/locales/pt/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | pt | `src/locales/pt/pages.json` | AGC |
| `landing.trophyHero.valueProposition` | pt | `src/locales/pt/pages.json` | AGC |
| `auth.register.referralBonus` | sw | `src/locales/sw/pages.json` | AGC |
| `landing.finalCTA.description` | sw | `src/locales/sw/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | sw | `src/locales/sw/pages.json` | AGC |
| `landing.trophyHero.valueProposition` | sw | `src/locales/sw/pages.json` | AGC |
| `auth.register.referralBonus` | yo | `src/locales/yo/pages.json` | AGC |
| `landing.finalCTA.description` | yo | `src/locales/yo/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | yo | `src/locales/yo/pages.json` | AGC |
| `landing.trophyHero.valueProposition` | yo | `src/locales/yo/pages.json` | AGC |
| `auth.register.referralBonus` | zu | `src/locales/zu/pages.json` | AGC |
| `landing.finalCTA.description` | zu | `src/locales/zu/pages.json` | AGC |
| `landing.nominationPaths.votingFeature2` | zu | `src/locales/zu/pages.json` | AGC |
| `landing.trophyHero.valueProposition` | zu | `src/locales/zu/pages.json` | AGC |

**Current inventory:** 44 keys across 10 locales contain a prohibited-term
match; the `zh` locale has no match in this scan. This is a review queue, not
an approved translation or a rendered-public finding. Record human reviewer
and disposition before changing a locale file.
