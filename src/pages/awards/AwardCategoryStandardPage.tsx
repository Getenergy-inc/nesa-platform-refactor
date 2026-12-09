import { SITE_ORIGIN } from "@/config/siteOrigin";
import { useMemo, type ReactNode } from "react";

import { Helmet } from "react-helmet-async";

import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import {
  AwardHeroStandard,
  WhatThisRecognises,
  WhoIsThisFor,
  HallOfFamePreview,
  SubcategoryPathways,
  HowNominationWorks,
  IntegrityFirewallBlock,
  FinalAwardCTA,
  type HallNominee,
  type AwardCta,
} from "@/components/awards/standard/sections";
import { TierCategoryCards } from "@/components/awards/TierCategoryCards";
import { getAwardPageContent } from "@/config/awards/awardPageContent";
import { filterMasterNominees, getMasterRegions } from "@/lib/nomineeMasterData";
import { ICON_NOMINEES } from "@/data/iconAward";
import { getTierHeroImage } from "@/config/awards/subpageHeroImages";
import { resolveIconImage } from "@/data/iconAward/imageManifest";
import { AwardPageTabs, type AwardPageTab } from "@/components/awards/AwardPageTabs";

type Props = {
  slug: string;
  afterHero?: ReactNode;
  afterPathways?: ReactNode;
  beforeNominees?: ReactNode;
  nomineeDirectory?: ReactNode;
  heroBadge?: string;
  heroLead?: string;
  heroPrimaryCta?: AwardCta;
  heroSecondaryCta?: AwardCta;
  hideFinalCta?: boolean;
};

const TABS_BY_SLUG: Record<string, AwardPageTab[]> = {
  "africa-education-icon": [
    { id: "overview", label: "Overview" },
    { id: "categories", label: "Categories" },
    { id: "nominees", label: "Africa Education Impact Directory" },
    { id: "hall-of-fame", label: "Hall of Fame" },
    { id: "eligibility", label: "Eligibility" },
    { id: "process", label: "Selection Process" },
    { id: "nominate", label: "Nominate" },
  ],
  "gold-blue-garnet": [
    { id: "overview", label: "Overview" },
    { id: "categories", label: "Award Categories" },
    { id: "nominees", label: "Africa Education Impact Directory" },
    { id: "hall-of-fame", label: "Hall of Fame" },
    { id: "voting", label: "Voting" },
    { id: "eligibility", label: "Judging & Eligibility" },
    { id: "nominate", label: "Nominate" },
  ],
  "platinum-recognition": [
    { id: "overview", label: "Overview" },
    { id: "categories", label: "Recognition Categories" },
    { id: "nominees", label: "Recognised Education Enablers" },
    { id: "hall-of-fame", label: "Hall of Fame" },
    { id: "eligibility", label: "Eligibility" },
    { id: "process", label: "Recognition Process" },
  ],
  "influencer-education-impact-2026": [
    { id: "overview", label: "Overview" },
    { id: "categories", label: "Social · Sports · Music" },
    { id: "nominees", label: "Existing Nominees" },
    { id: "voting", label: "Voting" },
    { id: "hall-of-fame", label: "Hall of Fame" },
    { id: "nominate", label: "How to Nominate" },
  ],
};


/**
 * Unified premium award page. Drives every Tier / Pillar / Category page off the
 * same structure used by /awards/africa-education-icon.
 */
export default function AwardCategoryStandardPage({ slug, afterHero, afterPathways, beforeNominees, nomineeDirectory, heroBadge, heroLead, heroPrimaryCta, heroSecondaryCta, hideFinalCta }: Props) {
  const content = getAwardPageContent(slug);
  if (!content) return null;


  const { hero, eligibility, hallFilter, subcategories, finalCta } = content;

  // Build Hall of Fame nominees -------------------------------------------------
  const { hallNominees, totalCount, regionCount } = useMemo(() => {
    if (hallFilter.sourceIcon) {
      const mapped: HallNominee[] = ICON_NOMINEES.slice(0, 12).map((n) => ({
        id: n.id,
        name: n.name,
        href: `/nominees/africa-education-icon-award/${n.slug}`,
        country: n.country,
        region: n.region,
        classification: n.classification_slug.replace(/-/g, " "),
        subcategory: n.award_subcategory_slug.replace(/-/g, " "),
        summary: n.impact_summary,
        image: resolveIconImage(n.name) || n.image_url,
        verified: n.verification_status === "verified",
      }));
      return {
        hallNominees: mapped,
        totalCount: ICON_NOMINEES.length,
        regionCount: new Set(ICON_NOMINEES.map((n) => n.region)).size,
      };
    }
    const allRegions = getMasterRegions();
    const pool = filterMasterNominees({});
    const includes = hallFilter.categoryIncludes ?? [];
    const matched = includes.length
      ? pool.filter((n) => {
          const hay = `${n.category} ${n.subcategory} ${n.categorySlug} ${n.subcategorySlug}`.toLowerCase();
          return includes.some((k) => hay.includes(k));
        })
      : pool;
    const matchedRegions = new Set(matched.map((n) => n.region).filter(Boolean));
    const mapped: HallNominee[] = matched.slice(0, 12).map((n) => ({
      id: n.id,
      name: n.name,
      href: `/nominees/${n.categorySlug}/${n.slug}`,
      country: n.country,
      region: n.region,
      classification: n.pathway,
      subcategory: n.subcategory,
      summary: n.achievement,
      image: n.imageUrl,
      verified: n.workflowStatus === "nomination_cleared",
    }));
    return {
      hallNominees: mapped,
      totalCount: matched.length,
      regionCount: matchedRegions.size || allRegions.length,
    };
  }, [hallFilter]);

  const stats =
    hero.statsBuilder?.({
      nominees: totalCount,
      regions: regionCount,
      subcategories: subcategories.length,
      finalists: 0,
    }) ?? [];

  return (
    <>
      <Helmet>
        <title>{content.seoTitle}</title>
        <meta name="description" content={content.metaDescription} />
        <link rel="canonical" href={`${SITE_ORIGIN}${content.canonicalPath}`} />
        <meta property="og:title" content={content.seoTitle} />
        <meta property="og:description" content={content.metaDescription} />
      </Helmet>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Awards", path: "/awards" },
          { name: hero.title, path: content.canonicalPath },
        ]}
      />

      <div className="min-h-screen bg-charcoal text-white">
        <main>

          <section id="overview">
            <AwardHeroStandard
              pageSlug={content.slug}
              badge={heroBadge ?? hero.badge}
              title={hero.title}
              titleAccent={hero.titleAccent}
              subhead={hero.subhead}
              lead={heroLead ?? hero.lead}
              stats={stats}
              primaryCta={heroPrimaryCta ?? hero.primaryCta}
              secondaryCta={heroSecondaryCta ?? hero.secondaryCta}
              trustLine={hero.trustLine}
              heroImage={getTierHeroImage(content.slug)}
              heroImageAlt={`${hero.title} — Enablers of Education for All Across Africa`}
            />
          </section>
          {afterHero}

          {TABS_BY_SLUG[content.slug] ? (
            <AwardPageTabs tabs={TABS_BY_SLUG[content.slug]} />
          ) : null}

          <section id="categories">
            <WhatThisRecognises body={content.recognises} />
            <SubcategoryPathways pageSlug={content.slug} subcategories={subcategories} />
            {content.slug === "gold-blue-garnet" && (
              <TierCategoryCards tier="gold-blue-garnet" />
            )}
            {content.slug === "platinum-recognition" && (
              <TierCategoryCards tier="platinum-recognition" />
            )}
          </section>
          {afterPathways}
          {!nomineeDirectory && <section id="eligibility">
            <WhoIsThisFor
              canBeNominated={eligibility.canBeNominated}
              shouldNotBeNominated={eligibility.shouldNotBeNominated}
              evidence={eligibility.evidence}
              region={eligibility.region}
              pathway={eligibility.pathway}
            />
          </section>}
          {beforeNominees}
          {nomineeDirectory ?? (content.slug !== "influencer-education-impact-2026" && (
            <section id="nominees">
              <HallOfFamePreview
                pageSlug={content.slug}
                nominees={hallNominees}
                exploreAllHref={content.exploreAllHref}
                nominateHref={content.nominateHref}
              />
            </section>
          ))}
          {nomineeDirectory && <section id="eligibility">
            <WhoIsThisFor
              canBeNominated={eligibility.canBeNominated}
              shouldNotBeNominated={eligibility.shouldNotBeNominated}
              evidence={eligibility.evidence}
              region={eligibility.region}
              pathway={eligibility.pathway}
            />
          </section>}
          <section id="hall-of-fame" aria-label="Hall of Fame" />
          <section id="voting" />
          <section id="process">
            <HowNominationWorks />
            <IntegrityFirewallBlock />
          </section>
          {!hideFinalCta && <section id="nominate">
            <FinalAwardCTA
              pageSlug={content.slug}
              heading={finalCta.heading}
              body={finalCta.body}
              primaryCta={finalCta.primary}
              secondaryCta={finalCta.secondary}
            />
          </section>}
        </main>
      </div>


    </>
  );
}
