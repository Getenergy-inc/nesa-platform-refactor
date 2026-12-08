import { formatProgrammeEnd, NO_PUBLIC_VOTING, PROGRAMME } from "@/config/programme";

const SMALL_NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

export function smallNumber(value: number) {
  return SMALL_NUMBERS[value] ?? String(value);
}

function sentenceNumber(value: number) {
  const word = smallNumber(value);
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export const HOME_TITLE = "Recognising Africa’s Education Enablers";
export const DEFAULT_PAGE_TITLE = `${PROGRAMME.name} | ${HOME_TITLE}`;
export const DEFAULT_PAGE_DESCRIPTION = "NESA-Africa identifies, documents and recognises people and institutions advancing education across Africa, the Diaspora and Friends of Africa.";
export const HOMEPAGE_TRUST_LINE = `Evidence-led research. Independent judging. ${NO_PUBLIC_VOTING}`;
export const TEMPORARY_PROGRAMME_NOTICE = `${PROGRAMME.name}: nominations and evidence review are in progress. The online recognition programme is scheduled for ${formatProgrammeEnd()}. There is no public voting in 2026.`;
export const FOOTER_MISSION = "Identifying, documenting and recognising the enablers of education for all across Africa, the African Diaspora and Friends of Africa.";
export const FOOTER_INTEGRITY_NOTICE = "Nomination is free. Sponsorship, donations, endorsements and media participation do not influence recognition decisions. There is no public voting in 2026.";
export const HOME_INTEGRITY_STATEMENT = "Sponsorship, donations, endorsements, partnerships, publicity and media participation do not influence eligibility, scoring or recognition decisions.";
export const PROGRAMME_AT_A_GLANCE = [
  `${sentenceNumber(PROGRAMME.tierCount)} recognition tiers.`,
  `${PROGRAMME.awardCount} main awards and ${PROGRAMME.subcategoryCount} subcategories.`,
  `${sentenceNumber(PROGRAMME.independentJudges)} independent judges.`,
  `${PROGRAMME.nomineeResearchCorps} NRC members.`,
  "No public voting.",
  `Online recognition programme on ${formatProgrammeEnd()}.`,
] as const;

export const AWARDS_TITLE = `${sentenceNumber(PROGRAMME.tierCount)} Recognition Tiers, ${PROGRAMME.awardCount} Main Awards and ${PROGRAMME.subcategoryCount} Subcategories`;
export const AWARDS_DESCRIPTION = "NESA-Africa recognises different forms and levels of verified education contribution through a structured, evidence-led framework.";
export const CERTIFICATES_NOTICE = "Certificates of Recognition are separate from competitive awards and must not be presented as awards won.";

export const ABOUT_INTRO = `NESA-Africa—the New Education Standard Award Africa—is a pan-African education recognition and documentation programme hosted by ${PROGRAMME.host}.`;
export const ABOUT_PURPOSE = "To identify, document, verify, recognise, celebrate and connect the people and institutions enabling education across Africa.";
export const ABOUT_VISION = "An Africa in which meaningful contributions to education are visible, responsibly documented and strengthened through recognition, learning and partnership.";
export const ABOUT_MISSION = "To operate a credible recognition platform combining open nomination, consent, evidence review, structured research, independent judging and responsible storytelling.";
export const ABOUT_PRINCIPLES = [
  "Evidence before acclaim.",
  "Consent before publicity.",
  "Research before judging.",
  "Independence from sponsors and donors.",
  "Pan-African representation.",
  "Responsible, non-exaggerated storytelling.",
] as const;

export const VISION_2035_INTRO = "NESA-Africa’s long-term ambition is to build a trusted pan-African record of education contribution, strengthen responsible recognition and connect education enablers with learning and partnership opportunities.";
export const VISION_2035_PILLARS = [
  "Credible education-impact documentation.",
  "Representative African and Diaspora participation.",
  "Secure, auditable nomination and judging systems.",
  "Ethical media and public learning.",
  "Institutional partnership without judging influence.",
  "Long-term education legacy through the SCEF and EduAid-Africa ecosystem.",
] as const;

export const NOMINATION_REVIEW_NOTICE = "Submitting a nomination begins a review process. It does not confirm identity verification, eligibility, shortlisting, judging or recognition.";
export const NOMINATION_REVIEW_STEPS = [
  "Nomination received.",
  "Completeness and duplicate check.",
  "Identity and contact verification.",
  "Nominee consent.",
  "Evidence review.",
  "NRC research and profile preparation.",
  "Eligibility decision.",
  "Independent judging, where applicable.",
  "Recognition decision and formal notification.",
] as const;

export const NOMINATION_REQUIRED_INFORMATION = [
  "Nominator identity and functional email.",
  "Nominee identity and reliable contact details.",
  "Country, region and pathway.",
  "Approved award field.",
  "Clear education-contribution description.",
  "Dates, locations, beneficiaries and evidence links.",
  "Truthfulness and lawful-submission confirmation.",
] as const;
