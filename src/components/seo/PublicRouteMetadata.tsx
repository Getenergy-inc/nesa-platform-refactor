import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE_ORIGIN } from "@/config/siteOrigin";
import { AWARD_TIERS, AWARD_TIER_PATHS } from "@/config/awardCatalogue2026";
import { AFRICA_REGIONS } from "@/config/regions/africaRegions";
import { PROGRAMME_MEDIA_COPY, PROGRAMME_TITLE } from "@/config/programmeSchedule2026";
import { PROGRAMME, PUBLICATION_PENDING, TERMINOLOGY } from "@/config/programme";
import { DEFAULT_PAGE_DESCRIPTION, DEFAULT_PAGE_TITLE } from "@/config/publicCopy2026";
import { CORRECTION_REDIRECTS, isPrivateOrUtilityPath, ONLINE_PROGRAMME_PATH, PUBLIC_CORRECTION_ROUTES } from "@/config/publicRoutePaths";

const publicPaths = new Set<string>([
  ...PUBLIC_CORRECTION_ROUTES,
  ...AWARD_TIERS.flatMap(({ tier, awards }) => [
    AWARD_TIER_PATHS[tier], ...awards.map(({ slug }) => AWARD_TIER_PATHS[tier] + "/" + slug),
  ]),
  ...AFRICA_REGIONS.map(({ slug }) => "/nominees/region/" + slug),
]);
const aliases = new Set<string>(CORRECTION_REDIRECTS.map(([from]) => from));
const image = SITE_ORIGIN + "/og-image.png";
const labels: Record<string, string> = {
  [ONLINE_PROGRAMME_PATH]: PROGRAMME_TITLE,
  "/awards/winners": TERMINOLOGY.recognitionRecipients,
  "/trending": "Education Stories and Updates",
};

/** Layout defaults. Route-specific Helmet blocks can provide approved page copy. */
export function PublicRouteMetadata({ layout = false }: { layout?: boolean }) {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  if (aliases.has(path) || isPrivateOrUtilityPath(path)) {
    return <Helmet><meta name="robots" content="noindex,follow" /></Helmet>;
  }

  if (!publicPaths.has(path)) {
    return layout ? <Helmet><meta name="robots" content="noindex,follow" /></Helmet> : null;
  }
  const label = labels[path] ?? path.split("/").filter(Boolean)
    .map(part => part.replace(/-/g, " ").replace(/^\w/, letter => letter.toUpperCase()))
    .join(" · ");
  const title = path === "/" ? DEFAULT_PAGE_TITLE
    : path === ONLINE_PROGRAMME_PATH ? PROGRAMME_TITLE : label + " | " + PROGRAMME.name;
  const description = path === "/" ? DEFAULT_PAGE_DESCRIPTION
    : path === ONLINE_PROGRAMME_PATH ? PROGRAMME_MEDIA_COPY : label + ". " + PUBLICATION_PENDING;
  const url = SITE_ORIGIN + path;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
