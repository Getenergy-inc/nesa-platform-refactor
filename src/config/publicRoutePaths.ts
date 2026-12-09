export const ONLINE_PROGRAMME_PATH = "/media/gala";
export const CORRECTIONS_PATH = "/request-a-correction";
export const NOMINATION_GUIDE_PATH = "/nominate";

export const PUBLIC_CORRECTION_ROUTES = [
  "/", "/about", "/about/vision-2035", "/about/nesa-africa-2028-2030",
  "/awards", "/awards/categories", "/awards/winners", NOMINATION_GUIDE_PATH,
  "/nominees", "/nominees/africa-education-icon-award", "/timeline",
  "/research-and-judging", ONLINE_PROGRAMME_PATH, "/media", "/media/tv",
  "/media/webinars", "/videos", "/journal", "/trending", "/impact",
  "/ecosystem", "/programs", "/movement", "/sponsors", "/ambassadors",
  "/chapters", "/impact/nominate-school", "/contact", "/policies",
  "/get-involved", "/faqs", "/volunteers", "/volunteers/webinar-host",
  "/volunteers/podcast-host", "/volunteers/production", "/donate", CORRECTIONS_PATH,
] as const;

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
  ["/programme/2026", ONLINE_PROGRAMME_PATH], ["/programme-2026", ONLINE_PROGRAMME_PATH],
  ["/events/tickets", ONLINE_PROGRAMME_PATH], ["/prenominate", NOMINATION_GUIDE_PATH],
  ["/submit-nomination", NOMINATION_GUIDE_PATH], ["/nominate/all", NOMINATION_GUIDE_PATH],
  ["/faq", "/faqs"], ["/programs/nesa-africa", "/"],
] as const;
