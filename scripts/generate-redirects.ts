/**
 * Generates public/_redirects so that:
 *   - Every React Router path (from src/App.tsx) is explicitly served
 *     /index.html with status 200 (SPA hydration works on deep links).
 *   - Legacy / alias URLs return a 301 to their canonical path.
 *   - Anything else falls through to /404.html with a real HTTP 404 status.
 *
 * Runs from `predev` and `prebuild` hooks so the file stays in sync with
 * src/App.tsx routes automatically.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { AFRICA_REGIONS } from "../src/config/regions/africaRegions.ts";
import { AWARD_TIER_PATHS } from "../src/config/awardCatalogue2026.ts";
import { CORRECTIONS_PATH } from "../src/config/publicSiteNotices.ts";

const APP_TSX = resolve("src/App.tsx");
const OUT = resolve("public/_redirects");

// ----------------------------------------------------------------------------
// 1. Extract all <Route path="..."> values from src/App.tsx
// ----------------------------------------------------------------------------
const source = readFileSync(APP_TSX, "utf8");
const routeRe = /<Route\s+path=["']([^"']+)["']/g;
const rawPaths = new Set<string>([CORRECTIONS_PATH]);
for (const m of source.matchAll(routeRe)) {
  rawPaths.add(m[1]);
}

// The app registers these region routes from the same canonical registry.
for (const { slug } of AFRICA_REGIONS) {
  for (const suffix of ["", "/:categorySlug", "/:categorySlug/:subcategorySlug"]) {
    rawPaths.add("/nominees/" + slug + suffix);
  }
}

const PAD = 60;
function rule(from: string, to: string, status: number) {
  return `${from.padEnd(PAD)} ${to.padEnd(20)} ${status}`;
}

// Skip the wildcard NotFound route — it's the whole point of the 404 fallback.
const spaPaths = Array.from(rawPaths)
  .filter((p) => p !== "*" && p !== "/*")
  .sort((a, b) => {
    // Longest / most-specific first so /foo/:a/:b wins over /foo/:a
    if (a.length !== b.length) return b.length - a.length;
    return a.localeCompare(b);
  });

// ----------------------------------------------------------------------------
// 2. Legacy 301 aliases (curated — these are URLs that may exist out in the
//    wild but are NOT defined as Routes in App.tsx). Each must redirect
//    BEFORE the 200/SPA block so the canonical URL wins in the address bar.
// ----------------------------------------------------------------------------
const retiredCommercePaths = [
  "/merch", "/merchandise", "/buy-merchandise", "/shop", "/shop/*",
  "/store", "/shop-now", "/cart", "/checkout", "/orders/:id", "/bulk-orders",
];
const legacy301: Array<[string, string]> = [
  // Sponsorship / partnerships
  ["/sponsorship", "/sponsor"],
  ["/sponsorships", "/sponsor"],
  ["/engage/sponsor", "/sponsor"],
  ["/engage/partner", "/partners"],
  ["/engage/endorse", "/endorse-nesa"],
  ["/engage/media-partner", "/partners"],
  ["/engage/exhibit", "/partners"],
  ["/engage/volunteer", "/volunteer"],
  ["/engage/volunteers", "/volunteers"],
  ["/engage/community-chapter", "/chapters"],
  ["/engage/store", "/impact"],
  ["/engage/contact-partnerships", "/partners"],
  ["/endorsement", "/endorse-nesa"],
  // Support aliases
  ["/faq", "/faqs"],
  ["/support/faqs", "/faqs"],
  ["/support/contact", "/contact"],
  ["/support/help-desk", "/contact"],
  ["/support/technical-support", "/contact"],
  ["/support/nomination-support", "/contact"],
  ["/support/sponsorship-support", "/contact"],
  // About aliases
  ["/about/people", "/about"],
  ["/about/team", "/about"],
  ["/about/judges", "/judges"],
  ["/about/volunteers", "/volunteers"],
  ["/about/advisory-board", "/about/governance"],
  ["/about/ambassadors", "/ambassadors"],
  ["/meet-our-judges", "/judges"],
  ["/meet-our-volunteers", "/volunteers"],
  // Awards aliases
  ["/awards/influencers-education-impact", "/awards/influencer-education"],
  ["/awards/eligibility-criteria", "/guidelines/nominees"],
  ["/awards/nomination-process", "/nominate"],
  // Impact Programs aliases
  ["/impact-programs", "/impact"],
  ["/impact-programs/eduaid-africa", "/eduaid"],
  ["/impact-programs/rebuild-my-school-africa", "/rebuild"],
  ["/impact-programs/post-award-legacy", "/rebuild"],
  ["/impact-programs/webinars", "/media/webinars"],
  ["/impact-programs/community-chapters", "/chapters"],
  ["/impact-programs/digital-learning-inclusion", "/impact"],
  ["/eduaid-africa", "/eduaid"],
  ["/rebuild-my-school-africa", "/rebuild"],
  // Media aliases
  ["/media/nesa-africa-tv", "/media/tv"],
  ["/nesa-tv", "/media/tv"],
  ["/nesa-africa-tv", "/media/tv"],
  ["/media/news", "/media"],
  ["/media/press-releases", "/media"],
  ["/media/media-kit", "/media"],
  ["/media/interviews-features", "/media"],
  ["/media/accreditation", "/media"],
  // Store
  ...retiredCommercePaths.map((path): [string, string] => [path, "/impact"]),
  // Auth aliases not already in App.tsx
  ["/sign-in", "/login"],
  ["/sign-up", "/register"],
  ["/get-started", "/register"],
  // Legal
  ["/privacy-policy", "/policies"],
  ["/terms", "/policies"],
  ["/cookie-policy", "/policies"],
  // Public programme and retired participation aliases
  ["/nominees/catalogue", "/nominees"],
  ["/nominees/gold-special-recognition", AWARD_TIER_PATHS[2]],
  ...(["music", "social-media", "sports"] as const).flatMap((field): Array<[string, string]> => [
    ["/nominees/gold-special-recognition/" + field + "-for-education", AWARD_TIER_PATHS[2] + "/" + field],
    ["/nominees/gold-special-recognition/" + field + "-for-education/:nomineeSlug", AWARD_TIER_PATHS[2] + "/" + field],
  ]),
  ["/tickets", "/media/gala"],
  ["/buy-your-ticket", "/media/gala"],
  ["/gala", "/media/gala"],
  ["/programme-2026", "/programme/2026"],
  ["/gala/tickets", "/media/gala"],
  ["/gala/tables", "/media/gala"],
  ["/gala/attendance", "/media/gala"],
  ["/nrc", "/nrrc"],
  ["/nrc/*", "/nrrc/:splat"],
  ["/events", "/programme/2026"],
  ["/events/tourism", "/programme/2026"],
  ["/about/how-recognition-works", "/how-it-works"],
  ["/dashboard/wallet", "/"],
  ["/rebuild", "/support-a-special-needs-school"],
  ["/eduaid", "/support-a-special-needs-school"],
  ["/special-needs-education-support", "/support-a-special-needs-school"],
  // Misc
  ["/language", "/"],
];

// ----------------------------------------------------------------------------
// 3. Compose _redirects
// ----------------------------------------------------------------------------
const banner = `# Auto-generated by scripts/generate-redirects.ts
# DO NOT EDIT BY HAND — re-run \`tsx scripts/generate-redirects.ts\`
# or just \`npm run dev\` / \`npm run build\` (predev/prebuild hooks).
#
# Order matters:
#   1) 301 legacy aliases
#   2) Explicit 200 /index.html for every defined SPA route
#   3) Final /* /404.html 404 fallback so unknown URLs return a REAL 404 status
`;

const FORCE_LIVE_ROUTE_REDIRECTS = new Set([
  "/nominees/catalogue",
  "/tickets",
  "/buy-your-ticket",
  "/gala",
  "/programme-2026",
  "/gala/tickets",
  "/gala/tables",
  "/gala/attendance",
  "/nrc",
  "/nrc/*",
  "/events",
  "/events/tourism",
  "/vote",
  "/about/how-recognition-works",
  "/dashboard/votes",
  "/dashboard/wallet",
  "/rebuild",
  "/faq",
  ...retiredCommercePaths,
  "/eduaid",
  "/special-needs-education-support",
]);

// Redirect award aliases to the same criteria pages and filtered directory as the app.
const awardAliasPattern = /<Route path="([^"]+)" element=\{<Navigate to="([^"]+)" replace \/>\} \/>/g;
const awardAliases = Array.from(source.matchAll(awardAliasPattern))
  .map(([, from, to]): [string, string] => [from, to])
  .filter(([, to]) => /^\/awards\/(?:africa-education-icon|influencers-education-impact|platinum-certificate-categories|blue-garnet-categories|categories)(?:[/?]|$)/.test(to));
const awardAliasSources = new Set(awardAliases.map(([from]) => from));

const legacyBlock = legacy301
  .filter(([from]) => !awardAliasSources.has(from) && (!rawPaths.has(from) || FORCE_LIVE_ROUTE_REDIRECTS.has(from)))
  .concat(awardAliases)
  .map(([from, to]) => rule(from, to, 301))
  .join("\n");

const unpublished2027Paths = new Set(["/about/nesa-africa-2027", "/about/2027"]);
const unpublishedBlock = [...unpublished2027Paths].map((path) => rule(path, "/about", 302)).join("\n");

const publicSpaPaths = spaPaths.filter((path) => !path.startsWith("/shop/") && !FORCE_LIVE_ROUTE_REDIRECTS.has(path) && !unpublished2027Paths.has(path) && !awardAliasSources.has(path));
const spaBlock = publicSpaPaths.map((p) => rule(p, "/index.html", 200)).join("\n");

const tail = `
# Final catch-all — REAL HTTP 404 for anything not matched above.
# /404.html is a copy of the SPA shell; React Router still renders the
# branded NotFound page, but bots / crawlers see a true 404 status.
${rule("/*", "/404.html", 404)}
`;

const output = `${banner}
# --- 1. Legacy 301 aliases ---
${legacyBlock}

# Unpublished 2027 draft (return to About until approved)
${unpublishedBlock}

# --- 2. SPA routes (${publicSpaPaths.length} explicit paths from src/App.tsx) ---
${spaBlock}

# --- 3. True-404 fallback ---
${tail}`;

writeFileSync(OUT, output);
console.log(
  `_redirects written: ${legacy301.length} legacy 301s + ${publicSpaPaths.length} SPA 200s + 1 true 404`,
);
