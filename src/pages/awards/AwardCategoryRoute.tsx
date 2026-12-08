import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { AwardResearchContext } from "@/components/awards/AwardResearchContext";
import { Button } from "@/components/ui/button";
import { AWARD_DIRECTORY, AWARD_TIER_PAGES, getAwardStatus, type DirectoryAward } from "@/config/awardDirectory2026";
import { NOMINEE_TYPE_LABELS } from "@/config/recognition2026/nomineeTypes";
import { NO_PUBLIC_VOTING, NO_RECIPIENT_LIST, PROGRAMME, PUBLICATION_PENDING } from "@/config/programme";
import { CERTIFICATES_NOTICE, HOME_INTEGRITY_STATEMENT } from "@/config/publicCopy2026";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";
import { SITE_ORIGIN } from "@/config/siteOrigin";
import { TIER_PRESENTATION_2026 } from "@/features/tiers/TierContent2026";

export function AwardDirectoryCards({ awards, now }: { awards: readonly DirectoryAward[]; now: number }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {awards.map((award) => (
        <li key={award.slug} className="flex flex-col rounded-xl border border-gold/20 bg-charcoal-light/60 p-5">
          <p className="text-sm text-gold">Tier {award.tier} · {award.tierName}</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-ivory">{award.name.replace(" - ", " — ")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ivory/75">{award.purpose}</p>
          <p className="my-4 text-sm text-ivory/75">{award.scope} · {getAwardStatus(award, now) ?? PUBLICATION_PENDING}</p>
          <Link to={award.href} className="mt-auto self-start font-semibold text-gold underline" aria-label={"View criteria for " + award.name}>View criteria</Link>
        </li>
      ))}
    </ul>
  );
}

interface Props {
  tier: keyof typeof AWARD_TIER_PAGES;
  detail?: boolean;
}

export default function AwardCategoryRoute({ tier, detail = false }: Props) {
  const { slug } = useParams();
  const parent = AWARD_TIER_PAGES[tier];
  const awards = AWARD_DIRECTORY.filter((award) => award.tier === tier);
  const award = detail ? awards.find((item) => item.slug === slug) : undefined;
  if (detail && !award) return <Navigate to={parent.href} replace />;

  const title = award ? award.name.replace(" - ", " — ") : parent.title;
  const description = award?.purpose ?? ("description" in parent ? parent.description : PUBLICATION_PENDING);
  const image = TIER_PRESENTATION_2026.find((item) => item.tier === tier)?.image;
  const nomination = PUBLIC_ACTIONS_2026.nominate;
  const canonical = SITE_ORIGIN + (award?.href ?? parent.href);
  const pageTitle = title + " | " + PROGRAMME.name;
  const now = Date.now();
  const registry = award?.registry;

  return (
    <div className="min-h-screen bg-charcoal text-ivory">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
      </Helmet>
      <section className="border-b border-gold/20 bg-charcoal-light/40">
        <div className="container mx-auto grid items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <Link to={award ? parent.href : "/awards/categories"} className="text-sm text-gold underline">
              {award ? parent.title : "Award categories"}
            </Link>
            <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{title}</h1>
            {!award && <p className="mt-4 text-lg leading-relaxed text-ivory/80">{description}</p>}
            {!award && tier === 1 && (
              <div className="mt-5 space-y-3 text-ivory/80">
                <p>Each Icon field is reviewed through the participation pathways: Africans in Africa, Africans in the Diaspora and Friends of Africa.</p>
                <p>The 2026 focus allows up to {PROGRAMME.maximumIcons} principal Icon recognitions.</p>
                <a href="#award-fields" className="inline-block text-gold underline">View Icon Fields</a>
              </div>
            )}
          </div>
          {image && <img src={image} alt="" className="aspect-[16/8] w-full rounded-xl object-cover" />}
        </div>
      </section>
      <div className="container mx-auto px-4 py-10">
        {award ? (
          <div className="max-w-4xl space-y-7">
            <section aria-labelledby="award-recognised">
              <h2 id="award-recognised" className="font-display text-2xl">What is recognised</h2>
              <p className="mt-2 text-ivory/80">{award.purpose}</p>
            </section>
            <section aria-labelledby="award-eligible">
              <h2 id="award-eligible" className="font-display text-2xl">Who is eligible</h2>
              <p className="mt-2 text-ivory/80">{(award.field?.nomineeTypes ?? registry?.nomineeTypes)?.map((type) => NOMINEE_TYPE_LABELS[type]).join(", ") ?? PUBLICATION_PENDING}</p>
              <p className="mt-1 text-ivory/75">Geographic scope: {award.scope}</p>
            </section>
            <section aria-labelledby="award-evidence">
              <h2 id="award-evidence" className="font-display text-2xl">Evidence expected</h2>
              {award.field && <p className="mt-2 text-ivory/80">{award.field.evidenceSummary}</p>}
              {registry?.evidenceRequired.length ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-ivory/80">
                  {registry.evidenceRequired.map((evidence) => <li key={evidence}>{evidence}</li>)}
                </ul>
              ) : <p className="mt-2 text-ivory/80">{PUBLICATION_PENDING}</p>}
            </section>
            <section aria-labelledby="award-exclusions">
              <h2 id="award-exclusions" className="font-display text-2xl">Exclusions</h2>
              {award.exclusion && <p className="mt-2 text-ivory/80">{award.exclusion}</p>}
              <p className="mt-2 text-ivory/80">{HOME_INTEGRITY_STATEMENT}</p>
            </section>
            <section aria-labelledby="award-status">
              <h2 id="award-status" className="font-display text-2xl">Current status</h2>
              <p className="mt-2 text-ivory/80">{getAwardStatus(award, now) ?? PUBLICATION_PENDING}</p>
              <p className="mt-2 text-ivory/80">{NO_RECIPIENT_LIST}</p>
            </section>
          </div>
        ) : (
          <section id="award-fields" className="scroll-mt-32" aria-label="Award fields">
            <AwardDirectoryCards awards={awards} now={now} />
          </section>
        )}
        <div className="mt-8 space-y-3">
          {tier !== 1 && <p className="text-ivory/80">{CERTIFICATES_NOTICE}</p>}
          {tier === 2 && <p className="text-ivory/80">{NO_PUBLIC_VOTING}</p>}
          <Button asChild className="bg-gold text-charcoal hover:bg-gold/90">
            <a href={nomination.href} target="_blank" rel="noopener noreferrer">
              {!award && tier === 1 ? "Nominate an Education Enabler" : nomination.label}
            </a>
          </Button>
        </div>
      </div>
      {registry && <AwardResearchContext categorySlug={registry.slug} />}
    </div>
  );
}
