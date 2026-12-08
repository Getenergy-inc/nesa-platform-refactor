import commonEnglish from "@/locales/en/common.json";
import { NOMINATIONS_CLOSE_ISO } from "@/config/nominationWindows2026";

export const onlineProgrammeDate = "2026-12-13";

export const PROGRAMME = {
  name: "NESA-Africa 2026",
  publicIdentity: "The African Blue-Garnet Awards for Education",
  host: "Santos Creations Educational Foundation",
  hostShortName: "SCEF",
  onlineProgrammeDate,
  tierCount: 4,
  awardCount: 22,
  subcategoryCount: 90,
  independentJudges: 9,
  nomineeResearchCorps: 27,
  maximumIcons: 9,
  invitedParticipants: { approximateMinimum: 20, approximateMaximum: 30 },
  nominationFee: 0,
  certificatesSeparateFromAwards: true,
  publicVoting: false,
  agcVoting: false,
  ticketing: false,
  physicalVenue: false,
  corporateTables: false,
  judgingWeight: { sponsorship: 0, donations: 0, endorsements: 0, media: 0 },
} as const;

/** Presentation labels and existing route slugs. Nomination keys remain in their own registry. */
export const AWARD_TIERS = [
  {
    tier: 1,
    slug: "africa-education-icon",
    name: "Africa Education Icon",
    awards: [
      { slug: "africa-education-philanthropy-icon", name: "Education Philanthropy Icon" },
      { slug: "literary-new-curriculum-advocate-icon", name: "Literary and New Curriculum Advocate Icon" },
      { slug: "africa-technical-educator-icon", name: "Technical Educator Icon" },
    ],
  },
  {
    tier: 2,
    slug: "influencer-education-impact",
    name: "Influencers Education Impact",
    awards: [
      { slug: "social-media", name: "Social Media Influencers Supporting Education" },
      { slug: "sports", name: "Sports Icons Supporting Education" },
      { slug: "music", name: "Music Icons Supporting Education" },
    ],
  },
  {
    tier: 3,
    slug: "platinum",
    name: "Platinum Certificate",
    awards: [
      { slug: "library-nigeria", name: "Best Tertiary Institution Library - Nigeria" },
      { slug: "rd-nigeria", name: "Excellence in Research and Development for Education - Nigeria" },
      { slug: "christian-education-africa", name: "Excellence in Christian Education - Africa" },
      { slug: "islamic-education-africa", name: "Excellence in Islamic Education - Africa" },
      { slug: "political-leaders-nigeria", name: "Excellence in Political Leadership for Education - Nigeria" },
      { slug: "international-education", name: "Excellence in International Partnership for Education - Africa" },
      { slug: "diaspora-impact", name: "Excellence in Diaspora Educational Impact - International" },
    ],
  },
  {
    tier: 4,
    slug: "gold-blue-garnet",
    name: "Gold-Blue Garnet",
    awards: [
      { slug: "csr-education-africa", name: "Best CSR for Education - Africa" },
      { slug: "csr-education-nigeria", name: "Best CSR for Education - Nigeria" },
      { slug: "edutech-africa", name: "Best EduTech Innovation - Africa" },
      { slug: "media-advocacy-nigeria", name: "Best Media Organisation for Education Advocacy - Nigeria" },
      { slug: "ngo-education-nigeria", name: "Best NGO for Education Advancement - Nigeria" },
      { slug: "ngo-education-africa", name: "Best NGO for Education Advancement - Africa" },
      { slug: "stem-education-africa", name: "Best STEM Education Programme or Project - Africa" },
      { slug: "creative-arts-nigeria", name: "Best Creative Arts Contribution to Education - Nigeria" },
      { slug: "education-state-nigeria", name: "Best Education Policy and Implementation State - Nigeria" },
    ],
  },
] as const;

/** The baseline count is approved. A reconciled list of names is still required. */
export const SUBCATEGORIES: readonly { slug: string; name: string; awardSlug: string }[] = [];

export const PUBLIC_NOMINATION_STATUSES = [
  "Nomination received",
  "Contact verification in progress",
  "Consent pending",
  "Evidence review in progress",
  "NRC research in progress",
  "Eligible for judging",
  "Recognition decision completed",
] as const;

export const INTERNAL_NOMINATION_OUTCOMES = [
  "incomplete",
  "duplicate",
  "withdrawn",
  "unable to verify",
  "ineligible",
  "deferred",
] as const;

export const TERMINOLOGY = {
  nomineeResearchCorps: "Nominee Research Corps",
  nomineeResearchCorpsAbbreviation: "NRC",
  recognitionRecipients: "Recognition Recipients",
  goldBlueGarnet: "Gold-Blue Garnet",
} as const;

/** Review flags for outdated claims; approved negations and historical references need context. */
export const PROHIBITED_TERMS = [
  "public voting",
  "AGC",
  "Afri-Gold Coin",
  "Gold Voting",
  "Blue Garnet Voting",
  "vote now",
  "60%/40%",
  "18 categories",
  "96 subcategories",
  "27 judges",
  "ICC Lagos",
  "2,500",
  "$30",
  "$200",
  "$150",
  "$5,000",
  "corporate table",
  "physical gala",
  "venue to be announced",
  "Nomination Review Committee",
  "verified nominee",
  "guaranteed",
  "winner",
  "finalist",
  "shortlisted",
  "gala",
  "tickets",
  "lovable.app preview domains",
] as const;

/** Optional public HTTPS Google Forms URL. No credential belongs in a Vite variable. */
function getConfiguredNominationFormUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value.trim());
    if (
      url.origin === "https://docs.google.com" &&
      !url.username && !url.password &&
      /^\/forms\/d\/(?:e\/)?[^/]+\/viewform\/?$/.test(url.pathname) &&
      !url.search && !url.hash
    ) return url.href.replace(/\/$/, "");
  } catch {
    // Ignore malformed configuration and let the existing form adapter use its fallback.
  }
  return undefined;
}

export const NOMINATION_FORM_URL = getConfiguredNominationFormUrl(import.meta.env.VITE_NOMINATION_FORM_URL);

export const PROGRAMME_END_DATE = onlineProgrammeDate;

/** The calendar-day boundary in West Africa Time. The programme start time is pending. */
export const GALA_COUNTDOWN_DATETIME = `${onlineProgrammeDate}T00:00:00+01:00`;
export const GALA_COUNTDOWN_TARGET = new Date(GALA_COUNTDOWN_DATETIME);

/** Compatibility exports for consumers that use a timestamp. */
export const PROGRAMME_END_DATETIME = GALA_COUNTDOWN_DATETIME;
export const PROGRAMME_END = new Date(PROGRAMME_END_DATETIME);

export function formatProgrammeEnd(
  locale = "en-GB",
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" },
): string {
  return PROGRAMME_END.toLocaleDateString(locale, { timeZone: "Africa/Lagos", ...options });
}

export const PROGRAMME_END_LABEL = `${formatProgrammeEnd("en-GB", { weekday: "long" })} ${formatProgrammeEnd()}`;
export const PROGRAMME_END_SHORT_LABEL = formatProgrammeEnd("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const PROGRAMME_END_LONG_LABEL = `${PROGRAMME_END_LABEL} · Online`;

/** Compatibility shape for the existing programme presentation. */
export const ONLINE_GALA = {
  maximumIcons: PROGRAMME.maximumIcons,
  productionParticipants: PROGRAMME.invitedParticipants,
  onlineOnly: true,
  publicVoting: PROGRAMME.publicVoting,
  ticketSales: PROGRAMME.ticketing,
  continuingRecognitionEndsOn: NOMINATIONS_CLOSE_ISO,
  copy: {
    ...commonEnglish.onlineGala,
    summary: commonEnglish.onlineGala.summary.replace("{{programmeDate}}", PROGRAMME_END_LABEL),
  },
} as const;

export const PROGRAMME_PUBLIC_NOTICE = `The NESA-Africa 2026 Online Recognition Programme is scheduled for ${PROGRAMME_END_LABEL}. Live participation is by invitation and operational approval. Public viewing information will be released after approval and technical testing.`;

export const LEGACY_WINDOW_LABEL = "December 2026 – December 2027";

export const NO_PUBLIC_VOTING = "No public voting in 2026.";
export const NO_RECIPIENT_LIST = "2026 recognition decisions are in progress. No recipient list has been published.";
export const PUBLICATION_PENDING = "Under review—publication pending.";
export const NO_AUTHORISED_RECORDS = "No authorised records are available in this section yet.";
export const FUTURE_PROGRAMME_NOTICE = "This page describes a proposed future programme evolution. The 2026 recognition process has no public voting. Future rules will apply only after formal approval and publication.";
