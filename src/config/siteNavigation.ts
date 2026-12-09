// Canonical NESA-Africa 2026 public navigation.
// Owner-approved labels and destinations; route guards remain authoritative.
import { AWARD_TIER_PATHS } from "@/config/awardCatalogue2026";
import { CORRECTIONS_PATH } from "@/config/publicSiteNotices";
import { TERMINOLOGY } from "@/config/programme";
import { NOMINATE_CTA } from "./campaignPhase";

export interface NavChild { label: string; href: string; description?: string }
export interface NavSection { title: string; items: NavChild[] }
export interface NavItem {
  label: string;
  shortLabel?: string;
  href: string;
  children?: NavChild[];
  sections?: NavSection[];
  megaMenu?: "education-enablers";
  analyticsId?: string;
  panelHeading?: string;
  /** Render the panel heading as the tappable link to `href` instead of an "… overview" list item. */
  headingLink?: boolean;
  panelSubheading?: string;
  panelFooter?: { note: string; ctaLabel: string; ctaHref: string };
}

export const PRIMARY_NAV_VISIBLE_XL = 6;

export const SITE_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about", children: [
    { label: "Vision 2035", href: "/about/vision-2035" },
    { label: "NESA-Africa 2028–2030", href: "/about/nesa-africa-2028-2030" },
  ] },
  { label: "Awards", href: "/awards", children: [
    { label: "How Recognition Works", href: "/awards#how" },
    { label: "Africa Education Icon", href: AWARD_TIER_PATHS[1] },
    { label: "Influencers Education Impact", href: AWARD_TIER_PATHS[2] },
    { label: "Platinum Certificate", href: AWARD_TIER_PATHS[3] },
    { label: TERMINOLOGY.goldBlueGarnet, href: AWARD_TIER_PATHS[4] },
    { label: "Timeline", href: "/awards#timeline" },
  ] },
  { label: "Nominate", href: "/nominate" },
  { label: "Nominees", href: "/nominees" },
  { label: "NRC & Judging", href: "/research-and-judging" },
  { label: "2026 Programme", href: "/programme/2026" },
  { label: "Media", href: "/media" },
  { label: "Impact", href: "/impact" },
  { label: "Partners", href: "/sponsors" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export const STANDARD_LINKS = {
  accessibility: { label: "Accessibility" },
  privacy: { label: "Privacy", href: "/policies#privacy" },
  consent: { label: "Consent", href: "/policies#consent" },
  safeguarding: { label: "Safeguarding", href: "/policies#safeguarding" },
  complaints: { label: "Complaints and corrections", href: CORRECTIONS_PATH },
  terms: { label: "Terms of use", href: "/policies#terms" },
} satisfies Record<string, { label: string; href?: string }>;

export const UTILITY_NAV: { label: string; href?: string }[] = [
  STANDARD_LINKS.accessibility, STANDARD_LINKS.privacy, STANDARD_LINKS.safeguarding,
  STANDARD_LINKS.complaints, STANDARD_LINKS.terms,
];

/** Phone navigation intentionally uses the same order as desktop. */
export const MOBILE_SITE_NAV: NavItem[] = SITE_NAV;

/** Destination choices only: selecting one never assigns or changes a role. */
export const SIGN_IN_WORKSPACES: NavChild[] = [
  { label: "Nominee Portal", href: "/nominee-portal" },
  { label: "NRRC Portal", href: "/nrrc", description: "Nominee Research and Review Corps (NRRC)" },
  { label: "Judges Arena", href: "/judges" },
  { label: "Volunteer Workspace", href: "/login?next=%2Fdashboard%2Fvolunteer" },
  { label: "Chapter Workspace", href: "/login?next=%2Folc%2Fdashboard" },
  { label: "Administrator Sign-In", href: "/login?next=%2Fadmin" },
];

export const MOBILE_QUICK_ACTIONS: NavItem[] = [
  { label: "Nominate", href: NOMINATE_CTA.href, analyticsId: "mobile_nominate" },
  { label: "Support a School", href: "/impact/special-needs-schools", analyticsId: "mobile_support_school" },
];

export { NOMINATE_CTA, CURRENT_PHASE } from "./campaignPhase";
