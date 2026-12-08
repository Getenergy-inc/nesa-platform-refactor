import { AWARD_TIERS, TERMINOLOGY } from "@/config/programme";
import { AWARD_TIER_PATHS } from "@/config/awardCatalogue2026";
import { getCategoryByTierAndSlug } from "@/config/recognition2026/categories";

type AwardTier = (typeof AWARD_TIERS)[number];
type AwardSlug = AwardTier["awards"][number]["slug"];
type Scope = "Africa" | "Nigeria" | "International";

export const AWARD_TIER_PAGES = {
  1: {
    href: AWARD_TIER_PATHS[1],
    title: "Africa Education Icon",
    description: "The programme’s highest recognition tier honours exceptional, sustained and verifiable contribution to African education.",
  },
  2: {
    href: AWARD_TIER_PATHS[2],
    title: "Influencers Education Impact",
    description: "Recognising public figures and digital voices whose documented actions have supported education. Audience size or fame alone is insufficient.",
  },
  3: {
    href: AWARD_TIER_PATHS[3],
    title: "Platinum Certificate Awards",
    description: "Recognising verified institutional, research, faith-based, leadership, library, partnership and Diaspora contributions to education.",
  },
  4: {
    href: AWARD_TIER_PATHS[4],
    title: `${TERMINOLOGY.goldBlueGarnet} Awards`,
  },
} as const;

// Presentation copy follows the 29 October corrections. Registry keys keep
// the existing participant types and intake rules authoritative.
const DETAILS: Record<AwardSlug, {
  registrySlug: string;
  fieldCode?: string;
  scope: Scope;
  recognised: string;
  exclusion?: string;
}> = {
  "africa-education-philanthropy-icon": { fieldCode: "ICON-PHIL", registrySlug: "africa-education-icon-award", scope: "Africa", recognised: AWARD_TIER_PAGES[1].description },
  "literary-new-curriculum-advocate-icon": { fieldCode: "ICON-LIT", registrySlug: "africa-education-icon-award", scope: "Africa", recognised: AWARD_TIER_PAGES[1].description },
  "africa-technical-educator-icon": { fieldCode: "ICON-TECH", registrySlug: "africa-education-icon-award", scope: "Africa", recognised: AWARD_TIER_PAGES[1].description },
  "social-media": { fieldCode: "INF-SOC", registrySlug: "influencer-education-impact-award", scope: "Africa", recognised: "Require evidence of education content, access, learning outcomes, fundraising or sustained mobilisation.", exclusion: "Engagement metrics may support reach but do not replace impact evidence." },
  "sports": { fieldCode: "INF-SPT", registrySlug: "influencer-education-impact-award", scope: "Africa", recognised: "Require verified education support such as scholarships, school programmes, facilities, mentoring or policy advocacy.", exclusion: "Audience size or fame alone is insufficient." },
  "music": { fieldCode: "INF-MUS", registrySlug: "influencer-education-impact-award", scope: "Africa", recognised: "Focus on verified funding, advocacy, learning programmes, scholarships, infrastructure or sustained mobilisation for education.", exclusion: "Audience size or fame alone is insufficient." },
  "library-nigeria": { registrySlug: "best-tertiary-institution-library", scope: "Nigeria", recognised: "Recognise measurable improvement in access, collections, digital services, inclusion, research support and learner use.", exclusion: "Do not rank solely by library size." },
  "rd-nigeria": { registrySlug: "research-development-education", scope: "Nigeria", recognised: "Recognise education research or development with credible methodology, application and benefit. Distinguish research outputs from demonstrated outcomes." },
  "christian-education-africa": { registrySlug: "christian-education-impact", scope: "Africa", recognised: "Recognise education access, quality, inclusion, teacher support or institutional contribution.", exclusion: "Do not score religious prominence." },
  "islamic-education-africa": { registrySlug: "islamic-education-impact", scope: "Africa", recognised: "Use the same neutral education-impact standard. Respect faith identity while assessing verified education benefit.", exclusion: "Do not score religious prominence." },
  "political-leaders-nigeria": { registrySlug: "political-leadership-education", scope: "Nigeria", recognised: "Assess policy, financing, implementation and measurable education outcomes." },
  "international-education": { registrySlug: "international-partnership-education", scope: "International", recognised: "Recognise equitable international partnerships with documented African education benefit, local ownership and responsible delivery." },
  "diaspora-impact": { registrySlug: "diaspora-educational-impact", scope: "International", recognised: "Recognise sustained Diaspora contribution to African education through knowledge, finance, programmes, institutions, advocacy or technology." },
  "csr-education-africa": { registrySlug: "best-csr-education-africa", scope: "Africa", recognised: "Assess strategic education purpose, beneficiaries, geographic reach, outcomes, inclusion, continuity and evidence.", exclusion: "Sponsorship of NESA-Africa must not count." },
  "csr-education-nigeria": { registrySlug: "best-csr-education-nigeria", scope: "Nigeria", recognised: "Assess strategic education purpose, beneficiaries, geographic reach, outcomes, inclusion, continuity and evidence. Use the same standard with Nigeria-specific evidence and lawful operations.", exclusion: "Sponsorship of NESA-Africa must not count." },
  "edutech-africa": { registrySlug: "best-edtech-innovation-africa", scope: "Africa", recognised: "Assess the education problem, usability, access, inclusion, data protection, adoption and evidence of learning or operational benefit.", exclusion: "Innovation claims alone are insufficient." },
  "media-advocacy-nigeria": { registrySlug: "best-media-education-advocacy-nigeria", scope: "Nigeria", recognised: "Assess sustained, accurate education journalism, advocacy or public learning.", exclusion: "Paid NESA publicity is not assessment evidence." },
  "ngo-education-nigeria": { registrySlug: "best-ngo-education-nigeria", scope: "Nigeria", recognised: "Assess governance, relevance, delivery, safeguarding, evidence and education outcomes in Nigeria." },
  "ngo-education-africa": { registrySlug: "best-ngo-education-africa", scope: "Africa", recognised: "Require credible cross-border or Africa-regional education contribution; do not infer continental impact from one-country activity." },
  "stem-education-africa": { registrySlug: "best-stem-education-programme-africa", scope: "Africa", recognised: "Assess access, participation, teaching quality, practical learning, inclusion and documented results. Include green and technical skills where relevant." },
  "creative-arts-nigeria": { registrySlug: "best-creative-arts-education-nigeria", scope: "Nigeria", recognised: "Assess verified education value delivered through music, film, literature, visual arts, theatre or other creative practice." },
  "education-state-nigeria": { registrySlug: "best-education-policy-state-nigeria", scope: "Nigeria", recognised: "Assess policy, financing, implementation and measurable outcomes." },
};

export const AWARD_DIRECTORY = AWARD_TIERS.flatMap((tier) =>
  tier.awards.map((award: AwardTier["awards"][number]) => {
    const { registrySlug, fieldCode, ...detail } = DETAILS[award.slug];
    const registry = getCategoryByTierAndSlug(tier.slug, registrySlug);
    const field = registry?.subcategories.find((item) => item.code === fieldCode);
    return {
      ...award,
      ...detail,
      purpose: tier.tier === 1 ? field?.description ?? detail.recognised : detail.recognised,
      tier: tier.tier,
      tierName: tier.name,
      href: `${AWARD_TIER_PAGES[tier.tier].href}/${award.slug}`,
      registry,
      field,
    };
  }),
);

export type DirectoryAward = (typeof AWARD_DIRECTORY)[number];
export const AWARD_STATUSES = ["Open", "Closed", "Research in progress", "Judging in progress", "Not active"] as const;

// Only the nomination window is published for each award. Research and
// judging stages require their own authorised source.
export function getAwardStatus(award: DirectoryAward, now = Date.now()) {
  if (!award.registry) return undefined;
  const opening = Date.parse(award.registry.openingDate);
  const closing = Date.parse(award.registry.closingDate);
  if (now < opening) return "Not active";
  return now < closing + 1000 ? "Open" : "Closed";
}

/** Resolve the existing public criteria aliases without changing intake keys. */
export function awardCriteriaHref(categorySlug: string, tierSlug?: string): string | undefined {
  const field = AWARD_DIRECTORY.find((award) =>
    award.field?.code.toLowerCase() === categorySlug && (!tierSlug || award.registry?.tier === tierSlug),
  );
  if (field) return field.href;
  const award = AWARD_DIRECTORY.find((item) =>
    item.registry?.slug === categorySlug && (!tierSlug || item.registry.tier === tierSlug),
  );
  if (award) return award.field ? AWARD_TIER_PAGES[award.tier].href : award.href;
}
