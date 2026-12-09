import { DEFAULT_OFFICIAL_NOMINATION_FORM_URL } from "@/config/nomination/officialNominationUrl";
import { SITE_ORIGIN } from "@/config/siteOrigin";
import { NOMINATION_FORM_URL } from "@/config/programme";
// Official NESA-Africa 2026 nomination Google Form — the single destination
// for every public nomination button and CTA.

export const OFFICIAL_NOMINATION_FORM_URL =
  NOMINATION_FORM_URL ?? DEFAULT_OFFICIAL_NOMINATION_FORM_URL;

export const OFFICIAL_NOMINATION_FORM_EMBED_URL = `${OFFICIAL_NOMINATION_FORM_URL}?embedded=true`;

/** True for any in-site link that starts or continues a nomination. */
export function isNominationHref(href: string | null | undefined): boolean {
  if (!href) return false;
  let path = href;
  try {
    const url = new URL(href, SITE_ORIGIN);
    if (url.origin !== SITE_ORIGIN && !href.startsWith("/")) {
      return url.href === OFFICIAL_NOMINATION_FORM_URL;
    }
    path = `${url.pathname}${url.hash}`;
  } catch {
    return false;
  }
  if (path === "/nominate/pages" || path.startsWith("/nominate/help-me-choose")) return false;
  return path === "/nominate" || path.startsWith("/nominate/") || path.startsWith("/nominate#") || path.endsWith("#nominate");
}
