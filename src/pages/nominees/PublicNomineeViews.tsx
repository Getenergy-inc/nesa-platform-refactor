import { EMPTY_DIRECTORY_NOTICE } from "@/config/publicSiteNotices";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { AWARD_DIRECTORY } from "@/config/awardDirectory2026";
import { AFRICA_REGIONS } from "@/config/regions/africaRegions";
import { NO_AUTHORISED_RECORDS, PROGRAMME, PUBLIC_NOMINATION_STATUSES, PUBLICATION_PENDING } from "@/config/programme";
import {
  CORRECTION_REQUEST_PATH, ICON_FIELDS, ICON_NOMINEE_PATH, ICON_PATHWAYS,
  NOMINEE_DIRECTORY_DESCRIPTION, NOMINEE_DIRECTORY_TITLE, PROFILE_REVIEW_NOTICE,
  PUBLISHED_NOMINEES, type PublishedNominee,
} from "@/config/publicNominees2026";
import { SITE_ORIGIN } from "@/config/siteOrigin";

const DIRECTORY_PATH = "/nominees";
const selectClass = "block w-full rounded-md border border-gold/25 bg-charcoal p-2 text-ivory";
const countries = Array.from(new Set([
  ...AFRICA_REGIONS.flatMap((region) => region.countries),
  ...PUBLISHED_NOMINEES.map((record) => record.country),
])).sort((a, b) => a.localeCompare(b));
const filters = [
  { key: "status", label: "Status", choices: PUBLIC_NOMINATION_STATUSES.map((name) => ({ key: name, name })) },
  { key: "award", label: "Award", choices: AWARD_DIRECTORY.map((award) => ({ key: award.slug, name: award.name })) },
  { key: "pathway", label: "Pathway", choices: ICON_PATHWAYS.map((pathway) => ({ key: pathway.slug, name: pathway.name })) },
  { key: "region", label: "Region", choices: AFRICA_REGIONS.map((region) => ({ key: region.slug, name: region.name })) },
  { key: "country", label: "Country", choices: countries.map((country) => ({ key: country, name: country })) },
] as const;

function ProfileFacts({ record, showRegion = false }: { record: PublishedNominee; showRegion?: boolean }) {
  const region = AFRICA_REGIONS.find((entry) => entry.slug === record.regionSlug);
  const pathway = ICON_PATHWAYS.find((entry) => entry.slug === record.pathway);
  const award = AWARD_DIRECTORY.find((entry) => entry.slug === record.awardSlug);
  return (
    <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
      <dt className="text-gold">Status</dt><dd>{record.status}</dd>
      <dt className="text-gold">{showRegion ? "Country/region" : "Country"}</dt><dd>{[record.country, showRegion && region?.name].filter(Boolean).join(" · ")}</dd>
      <dt className="text-gold">Pathway</dt><dd>{pathway?.name ?? PUBLICATION_PENDING}</dd>
      <dt className="text-gold">Award field</dt><dd>{award?.name ?? PUBLICATION_PENDING}</dd>
      <dt className="text-gold">Last updated</dt><dd><time dateTime={record.updatedOn}>{record.updatedOn}</time></dd>
    </dl>
  );
}

type Filters = Partial<Record<(typeof filters)[number]["key"], string>>;

function NomineeProfiles({ scope = {}, records = PUBLISHED_NOMINEES }: { scope?: Filters; records?: readonly PublishedNominee[] }) {
  const [query, setQuery] = useSearchParams();
  const options = (key: keyof Filters) => scope[key] ?? query.get(key) ?? "";
  const change = (key: keyof Filters, value: string) => {
    const next = new URLSearchParams(query);
    if (value) next.set(key, value);
    else next.delete(key);
    setQuery(next, { replace: true });
  };
  const profiles = records.filter((record) =>
    record.publicationConsent === "approved" &&
    (!options("status") || record.status === options("status")) &&
    (!options("award") || record.awardSlug === options("award")) &&
    (!options("pathway") || record.pathway === options("pathway")) &&
    (!options("region") || record.regionSlug === options("region")) &&
    (!options("country") || record.country === options("country")),
  );
  return (
    <section className="mt-8" aria-label="Authorised profiles">
      <fieldset className="rounded-xl border border-gold/20 p-4">
        <legend className="px-2 font-semibold text-gold">Filter profiles</legend>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filters.filter(({ key }) => !scope[key]).map(({ key, label, choices }) => (
            <label key={key} className="space-y-1 text-sm">
              <span>{label}</span>
              <select value={options(key)} onChange={(event) => change(key, event.target.value)} className={selectClass}>
                <option value="">All</option>
                {choices.map((choice) => <option key={choice.key} value={choice.key}>{choice.name}</option>)}
              </select>
            </label>
          ))}
        </div>
        <button type="button" className="mt-4 text-sm text-gold underline" onClick={() => setQuery({}, { replace: true })}>Clear filters</button>
      </fieldset>
      {profiles.length ? (
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {profiles.map((record) => (
            <li key={record.slug} className="rounded-xl border border-gold/20 bg-charcoal-light/60 p-5">
              <h2 className="text-xl font-semibold"><Link className="text-gold underline" to={DIRECTORY_PATH + "/" + encodeURIComponent(record.slug)}>{record.name}</Link></h2>
              <ProfileFacts record={record} />
            </li>
          ))}
        </ul>
      ) : <p role="status" className="mt-6 rounded-xl border border-gold/20 p-4 text-ivory/80">{NO_AUTHORISED_RECORDS} {EMPTY_DIRECTORY_NOTICE}</p>}
    </section>
  );
}

function NomineeHeader({ title, description, path, noindex = false }: { title: string; description: string; path?: string; noindex?: boolean }) {
  return (
    <>
      <Helmet>
        <title>{title + " | " + PROGRAMME.name}</title>
        <meta name="description" content={description} />
        {path && <link rel="canonical" href={SITE_ORIGIN + path} />}
        {noindex && <meta name="robots" content="noindex, follow" />}
      </Helmet>
      <h1 className="font-display text-4xl font-bold sm:text-5xl">{title}</h1>
      {description && <p className="mt-4 max-w-3xl text-ivory/80">{description}</p>}
    </>
  );
}

const pageClass = "container mx-auto px-4 py-12 text-ivory";

export function NomineeDirectoryPage() {
  const { categorySlug } = useParams();
  const award = categorySlug ? AWARD_DIRECTORY.find((entry) => entry.slug === categorySlug || entry.registry?.slug === categorySlug) : undefined;
  return (
    <div className={pageClass}>
      <NomineeHeader title={NOMINEE_DIRECTORY_TITLE} description={NOMINEE_DIRECTORY_DESCRIPTION} path={DIRECTORY_PATH} />
      <Link to={ICON_NOMINEE_PATH} className="mt-5 inline-block font-semibold text-gold underline">Africa Education Icon</Link>
      <NomineeProfiles scope={{ award: award?.slug }} />
      <section id="regions" className="mt-10 scroll-mt-32">
        <h2 className="font-display text-2xl">Regions</h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
          {AFRICA_REGIONS.map((region) => <li key={region.slug}><Link className="text-gold underline" to={DIRECTORY_PATH + "/region/" + region.slug}>{region.name}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}

export function PublicNomineeProfile() {
  const { slug, nomineeSlug } = useParams();
  const record = PUBLISHED_NOMINEES.find((entry) => entry.slug === (slug ?? nomineeSlug) && entry.publicationConsent === "approved");
  return (
    <article className={pageClass + " max-w-4xl"}>
      <Link to={DIRECTORY_PATH} className="mb-5 inline-block text-gold underline">{NOMINEE_DIRECTORY_TITLE}</Link>
      <NomineeHeader title={record?.name ?? PUBLICATION_PENDING} description={record ? "" : NO_AUTHORISED_RECORDS}
        noindex={!record} path={record ? DIRECTORY_PATH + "/" + encodeURIComponent(record.slug) : undefined} />
      {record && (
        <>
          <ProfileFacts record={record} showRegion />
          <h2 className="mt-8 font-display text-2xl">Education contribution under review</h2>
          <p className="mt-2 text-ivory/80">{record.summary}</p>
          <h2 className="mt-6 font-display text-2xl">Evidence documented</h2>
          {record.evidence.length ? (
            <ul className="mt-2 space-y-2">
              {record.evidence.map(({ label, url }) => <li key={url}><a className="text-gold underline" href={url} rel="noopener noreferrer">{label}</a></li>)}
            </ul>
          ) : <p className="mt-2 text-ivory/80">{NO_AUTHORISED_RECORDS} {EMPTY_DIRECTORY_NOTICE}</p>}
        </>
      )}
      <p className="mt-8 text-ivory/80">{PROFILE_REVIEW_NOTICE}</p>
      <div className="mt-4 flex gap-5"><Link className="text-gold underline" to={CORRECTION_REQUEST_PATH}>Request a correction</Link><Link className="text-gold underline" to="/policies#privacy">Privacy</Link></div>
    </article>
  );
}

export function IconNomineeDirectory() {
  const { sub, cls } = useParams();
  const field = ICON_FIELDS.find((entry) => entry.routeSlug === sub);
  const pathway = ICON_PATHWAYS.find((entry) => entry.slug === (cls ?? sub));
  if ((sub && !field && !pathway) || (cls && (!field || !pathway))) return <Navigate to={ICON_NOMINEE_PATH} replace />;

  const path = [ICON_NOMINEE_PATH, sub, cls].filter(Boolean).join("/");
  const title = pathway ? field ? field.name + " · " + pathway.name : pathway.name : field?.name ?? "Africa Education Icon Nominees";
  const description = field || pathway
    ? "The programme’s highest recognition tier honours exceptional, sustained and verifiable contribution to African education."
    : "Explore the Africa Education Icon nomination directory and its participation pathways.";
  return (
    <div className={pageClass}>
      <Link to={field || pathway ? ICON_NOMINEE_PATH : DIRECTORY_PATH} className="mb-5 inline-block text-gold underline">{field || pathway ? "Africa Education Icon" : NOMINEE_DIRECTORY_TITLE}</Link>
      <NomineeHeader title={title} description={description} path={path} />
      {field && <div className="mt-5"><h2 className="font-display text-2xl">Field purpose and evidence</h2><p className="mt-2">{field.purpose}</p><p className="mt-2">{field.field?.evidenceSummary ?? PUBLICATION_PENDING}</p></div>}
      {pathway && <div className="mt-5"><h2 className="font-display text-2xl">Who is eligible</h2><p className="mt-2">{pathway.eligibility}</p></div>}
      {!field && <ul className="mt-5 flex flex-wrap gap-5">{ICON_FIELDS.map((entry) => <li key={entry.slug}><Link className="text-gold underline" to={ICON_NOMINEE_PATH + "/" + entry.routeSlug}>{entry.name}</Link></li>)}</ul>}
      <h2 className="mt-6 font-display text-2xl">Participation pathways</h2>
      <ul className="mt-2 flex flex-wrap gap-5">{ICON_PATHWAYS.map((entry) => <li key={entry.slug}><Link className="text-gold underline" to={ICON_NOMINEE_PATH + (field ? "/" + field.routeSlug : "") + "/" + entry.slug}>{entry.name}</Link></li>)}</ul>
      <NomineeProfiles records={PUBLISHED_NOMINEES.filter((record) => ICON_FIELDS.some((entry) => entry.slug === record.awardSlug))} scope={{ award: field?.slug, pathway: pathway?.slug }} />
    </div>
  );
}

export function RegionalNomineeDirectory({ regionSlug }: { regionSlug: string }) {
  const { categorySlug } = useParams();
  const award = categorySlug ? AWARD_DIRECTORY.find((entry) => entry.slug === categorySlug || entry.registry?.slug === categorySlug) : undefined;
  const region = AFRICA_REGIONS.find((entry) => entry.slug === regionSlug);
  if (!region) return <Navigate to={DIRECTORY_PATH + "#regions"} replace />;
  return (
    <div className={pageClass}>
      <Link to={DIRECTORY_PATH + "#regions"} className="mb-5 inline-block text-gold underline">Regions</Link>
      <NomineeHeader title={region.name} description={region.description} path={DIRECTORY_PATH + "/region/" + region.slug} />
      <h2 className="mt-6 font-display text-2xl">Included countries</h2>
      <p className="mt-2">{region.countries.join(", ")}</p>
      <p className="mt-5 text-ivory/80">{NOMINEE_DIRECTORY_DESCRIPTION} The directory uses the region recorded for publication.</p>
      <Link to={CORRECTION_REQUEST_PATH} className="mt-3 inline-block text-gold underline">Request a correction</Link>
      <NomineeProfiles scope={{ region: region.slug, award: award?.slug }} />
    </div>
  );
}
