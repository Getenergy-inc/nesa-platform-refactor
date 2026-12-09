export { PROGRAMME_IDENTITY } from "../../../src/config/programmeIdentity.ts";
import { SITE_ORIGIN } from "../../../src/config/siteOrigin.ts";
import { CORRECTIONS_PATH } from "../../../src/config/publicRoutePaths.ts";

export { NOMINATION_REVIEW_NOTICE } from "../../../src/config/nominationReviewNotice.ts";
export const CORRECTIONS_URL = SITE_ORIGIN + CORRECTIONS_PATH;

const htmlEntities: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
};

export function escapeHtml(value: unknown): string {
  return (typeof value === "string" ? value : "").replace(/[&<>"']/g, char => htmlEntities[char]);
}

export function publicSiteOrigin(configured?: string): string {
  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === "https:" && !url.username && !url.password &&
          url.pathname === "/" && !url.search && !url.hash &&
          !/(^|\.)lovable\.app$/i.test(url.hostname)) return url.origin;
    } catch {
      // The configured origin is optional.
    }
  }
  return SITE_ORIGIN;
}
