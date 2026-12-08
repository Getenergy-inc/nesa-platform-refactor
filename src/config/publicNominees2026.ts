import { AWARD_DIRECTORY } from "@/config/awardDirectory2026";
import { PUBLIC_NOMINATION_STATUSES } from "@/config/programme";

export const NOMINEE_DIRECTORY_TITLE = "Nominee Profiles and Review Status";
export const NOMINEE_DIRECTORY_DESCRIPTION = "This directory publishes authorised information only at the appropriate review stage and subject to consent and verification controls.";
export const PROFILE_REVIEW_NOTICE = "Publication does not guarantee shortlisting, selection or recognition. Information may be corrected as verification continues.";
export const CORRECTION_REQUEST_PATH = "/contact?subject=correction";
export const ICON_NOMINEE_PATH = "/nominees/africa-education-icon-award";

export const ICON_PATHWAYS = [
  { slug: "africans-in-africa", name: "Africans in Africa", eligibility: "Individuals and institutions working within African countries and communities." },
  { slug: "diaspora-africans", name: "Africans in the Diaspora", eligibility: "Africans outside the continent whose verified work advances education for African learners, institutions or communities." },
  { slug: "friends-of-africa", name: "Friends of Africa", eligibility: "Non-African individuals and organisations making sustained and responsible contributions to education in Africa." },
] as const;

const ICON_ROUTE_FIELDS = {
  "africa-education-philanthropy-icon": "education-philanthropy-icon",
  "literary-new-curriculum-advocate-icon": "literary-new-curriculum-advocate",
  "africa-technical-educator-icon": "technical-educator-icon",
} as const;

export const ICON_FIELDS = AWARD_DIRECTORY.filter((award) => award.tier === 1).map((award) => ({
  ...award,
  routeSlug: ICON_ROUTE_FIELDS[award.slug as keyof typeof ICON_ROUTE_FIELDS],
}));

export interface PublishedNominee {
  slug: string;
  name: string;
  status: (typeof PUBLIC_NOMINATION_STATUSES)[number];
  country: string;
  regionSlug: string;
  pathway: (typeof ICON_PATHWAYS)[number]["slug"];
  awardSlug: (typeof AWARD_DIRECTORY)[number]["slug"];
  updatedOn: string;
  publicationConsent: "approved";
  summary: string;
  evidence: readonly { label: string; url: string }[];
}

// Only records explicitly cleared for public release belong in this list.
// Existing intake, nominee and research data lack a reconciled public status
// and consent record in the approved sources for this release.
export const PUBLISHED_NOMINEES: readonly PublishedNominee[] = [];
