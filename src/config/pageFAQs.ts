import { NO_PUBLIC_VOTING, PROGRAMME, TERMINOLOGY } from "@/config/programme";
import { ABOUT_INTRO, NOMINATION_REVIEW_NOTICE } from "@/config/publicCopy2026";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";
import { PROGRAMME_MEDIA_COPY, PROGRAMME_ACCESS_NOTICE } from "@/config/programmeSchedule2026";
import { CORRECTIONS_PATH, CORRECTIONS_TITLE, DONATION_UNAVAILABLE, SPONSOR_FIREWALL, VOLUNTEER_APPLICATION_NOTICE, VOLUNTEER_TERMS } from "@/config/publicSiteNotices";

export interface FAQ {
  q: string;
  a: string;
  ctas?: { label: string; href: string }[];
}

export interface FAQGroup {
  title: string;
  description?: string;
  faqs: FAQ[];
}

export interface PageFAQ extends FAQGroup {
  match: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export const NOMINATION_RECOGNITION_FAQ: FAQGroup = {
  title: "Nomination and Recognition Process",
  faqs: [
    { q: "Is nomination free?", a: "Nomination is free.", ctas: [PUBLIC_ACTIONS_2026.nominate] },
    { q: "What happens when I submit a nomination?", a: NOMINATION_REVIEW_NOTICE, ctas: [{ label: "Nomination guide", href: "/nominate" }] },
    {
      q: "Who researches nominations and makes recognition decisions?",
      a: `The ${TERMINOLOGY.nomineeResearchCorps} conducts preliminary research, identity/contact checks, consent verification, interviews, evidence review, profile preparation and dossier organisation. The ${PROGRAMME.independentJudges} judges make the independent recognition decisions.`,
    },
    { q: "How are recognition decisions made?", a: `Independent judging. ${NO_PUBLIC_VOTING} No AGC or Afri-Gold Coin voting.` },
  ],
};

const about: FAQGroup = { title: "About NESA-Africa", faqs: [{ q: "What is NESA-Africa?", a: ABOUT_INTRO }] };
const programme: FAQGroup = {
  title: "Online Recognition Programme",
  faqs: [{ q: "When and where is the programme?", a: `${PROGRAMME_MEDIA_COPY} ${PROGRAMME_ACCESS_NOTICE}`, ctas: [PUBLIC_ACTIONS_2026.onlineGala] }],
};
const sponsors: FAQGroup = {
  title: "Sponsorship and donations",
  faqs: [{ q: "Can sponsorship influence recognition?", a: SPONSOR_FIREWALL },
    { q: "Are online donations available?", a: DONATION_UNAVAILABLE }],
};
const volunteer: FAQGroup = {
  title: "Volunteering",
  faqs: [{ q: "Does an application confirm appointment?", a: VOLUNTEER_APPLICATION_NOTICE },
    { q: "What are the volunteer terms?", a: VOLUNTEER_TERMS }],
};
const corrections: FAQGroup = {
  title: "Corrections and consent",
  faqs: [{
    q: "How do I request a correction, withdraw consent or report a concern?",
    a: "A procedural appeal does not guarantee eligibility, selection or recognition.",
    ctas: [{ label: CORRECTIONS_TITLE, href: CORRECTIONS_PATH }],
  }],
};

export const FULL_FAQ_GROUPS = [about, NOMINATION_RECOGNITION_FAQ, programme, sponsors, volunteer, corrections];

export const PAGE_FAQS: PageFAQ[] = [
  { match: "/", ...NOMINATION_RECOGNITION_FAQ },
  { match: "/about", ...about },
  { match: "/media/gala", ...programme },
  { match: "/programme/2026", ...programme },
  { match: "/sponsor", ...sponsors },
  { match: "/sponsors", ...sponsors },
  { match: "/donate", ...sponsors },
  { match: "/volunteer", ...volunteer },
  { match: "/volunteers", ...volunteer },
  { match: "/contact", ...corrections },
  { match: CORRECTIONS_PATH, ...corrections },
];

export function getFAQsForPath(pathname: string): PageFAQ {
  const data = PAGE_FAQS.find(({ match }) => pathname === match || pathname.startsWith(`${match}/`))
    ?? { match: pathname, ...NOMINATION_RECOGNITION_FAQ };
  return { ...data, viewAllHref: "/faqs", viewAllLabel: "Frequently Asked Questions" };
}
