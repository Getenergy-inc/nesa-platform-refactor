import type { CategoryFaq } from "./types";
import { NO_PUBLIC_VOTING, PUBLICATION_PENDING } from "@/config/programme";
import { SPONSOR_FIREWALL } from "@/config/publicSiteNotices";

interface FaqInputs {
  eligibility: string;
  whoCanNominate: string;
  evidence: string;
  publicVoting: string;
  review: string;
  sponsorInfluence?: string;
  announcement?: string;
  howToNominate?: string;
}

export function buildStandardFaqs(i: FaqInputs): CategoryFaq[] {
  return [
    { q: "Who is eligible for this category?", a: i.eligibility },
    { q: "Who can nominate?", a: i.whoCanNominate },
    { q: "What evidence is required?", a: i.evidence },
    { q: "How is the category reviewed?", a: i.review },
    { q: "Is there public voting?", a: NO_PUBLIC_VOTING },
    { q: "Can sponsors influence this category?", a: SPONSOR_FIREWALL },
    { q: "When will recognition decisions be published?", a: PUBLICATION_PENDING },
    { q: "How do I nominate someone for this category?", a: "Use the official nomination form. Nomination is free." },
  ];
}
