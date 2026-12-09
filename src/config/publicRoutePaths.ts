import { LEGACY_AGC_FEATURES } from "@/config/programme";

export const ONLINE_PROGRAMME_PATH = "/programme/2026";
export const CORRECTIONS_PATH = "/request-a-correction";
export const NOMINATION_GUIDE_PATH = "/nominate";

export const LEGACY_AGC_ROUTE_PREFIXES = [
  "/wallet", "/dashboard/wallet", "/gfawzip", "/payments/gfawzip", "/getfinance",
  "/gfawzip-wallet", "/shop", "/merchandise", "/merch", "/store",
  "/buy-merchandise", "/shop-now", "/cart", "/checkout", "/orders",
  "/bulk-orders", "/education-enablers/claim-profile", "/claim",
  "/claim-profile", "/top-up", "/topup", "/sponsor", "/sponsorship",
  "/sponsorship-packages", "/sponsors/", "/olc", "/rebuild", "/rebuild-my-school",
  "/eduaid-africa/rebuild-my-school", "/admin/orders", "/admin/rebuild",
  "/admin/edx", "/admin/finance", "/admin/agc", "/admin/transactions",
] as const;

export function isLegacyAgcPath(path: string) {
  if (LEGACY_AGC_FEATURES) return false;
  const pathname = path.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  return LEGACY_AGC_ROUTE_PREFIXES.some(
    (prefix) => prefix.endsWith("/")
      ? pathname.startsWith(prefix)
      : pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export const PUBLIC_CORRECTION_ROUTES = ([
  "/", "/about", "/about/vision-2035", "/about/nesa-africa-2028-2030",
  "/awards", "/awards/categories", "/awards/winners", NOMINATION_GUIDE_PATH,
  "/nominees", "/nominees/africa-education-icon-award", "/timeline",
  "/research-and-judging", ONLINE_PROGRAMME_PATH, "/media", "/media/tv",
  "/media/webinars", "/videos", "/journal", "/trending", "/impact",
  "/ecosystem", "/programs", "/movement", "/sponsors", "/ambassadors",
  "/chapters", "/impact/nominate-school", "/contact", "/policies",
  "/get-involved", "/faqs", "/volunteers", "/volunteers/webinar-host",
  "/volunteers/podcast-host", "/volunteers/production", "/donate", CORRECTIONS_PATH,
] as const).filter((path) => !isLegacyAgcPath(path));

export const PRIVATE_ROUTE_PREFIXES = [
  "/admin", "/dashboard", "/account", "/auth", "/judge", "/judges",
  "/judges-arena", "/icon-jury", "/nrc", "/nrrc", "/olc", "/wallet",
  "/nominee", "/nominee-portal", "/volunteer", "/volunteers/command-center",
  "/otp", "/forgot-password", "/reset-password", "/maintenance",
] as const;

export function isPrivateOrUtilityPath(path: string) {
  return PRIVATE_ROUTE_PREFIXES.some(prefix => path === prefix || path.startsWith(prefix + "/"));
}

export const CORRECTION_REDIRECTS = [
  ["/tickets", ONLINE_PROGRAMME_PATH], ["/buy-your-ticket", ONLINE_PROGRAMME_PATH],
  ["/gala", ONLINE_PROGRAMME_PATH], ["/gala/tickets", ONLINE_PROGRAMME_PATH],
  ["/gala/attendance", ONLINE_PROGRAMME_PATH], ["/gala/tables", ONLINE_PROGRAMME_PATH],
  ["/media/gala", ONLINE_PROGRAMME_PATH], ["/programme-2026", ONLINE_PROGRAMME_PATH],
  ["/events/tickets", ONLINE_PROGRAMME_PATH], ["/prenominate", NOMINATION_GUIDE_PATH],
  ["/submit-nomination", NOMINATION_GUIDE_PATH], ["/nominate/all", NOMINATION_GUIDE_PATH],
  ["/faq", "/faqs"], ["/programs/nesa-africa", "/"],
] as const;
