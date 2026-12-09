export const DEFAULT_OFFICIAL_NOMINATION_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeBqubtaJlGCsc6n_NUuL3j_o2DVPWhIrq8ifm7-W3Vn1GxtQ/viewform";

export function getConfiguredNominationFormUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value.trim());
    if (
      url.origin === "https://docs.google.com" &&
      !url.username && !url.password &&
      /^\/forms\/d\/(?:e\/)?[^/]+\/viewform\/?$/.test(url.pathname) &&
      !url.search && !url.hash
    ) return url.href.replace(/\/$/, "");
  } catch {
    // Ignore malformed configuration and let the existing form adapter use its fallback.
  }
  return undefined;
}
