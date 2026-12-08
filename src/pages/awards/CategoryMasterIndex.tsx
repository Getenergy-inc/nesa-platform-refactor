import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { AWARD_DIRECTORY, AWARD_STATUSES, getAwardStatus } from "@/config/awardDirectory2026";
import { AWARD_TIERS, PROGRAMME } from "@/config/programme";
import { NOMINEE_TYPE_LABELS } from "@/config/recognition2026/nomineeTypes";
import { SITE_ORIGIN } from "@/config/siteOrigin";
import { AwardDirectoryCards } from "./AwardCategoryRoute";

const title = "Award categories";
const description = "Browse the " + PROGRAMME.awardCount + " main awards by tier, geographic scope, eligible participant type and current status.";
const scopes = Array.from(new Set(AWARD_DIRECTORY.map((award) => award.scope))).sort();
const participants = Array.from(new Set(AWARD_DIRECTORY.flatMap((award) => award.registry?.nomineeTypes ?? [])))
  .sort((a, b) => NOMINEE_TYPE_LABELS[a].localeCompare(NOMINEE_TYPE_LABELS[b]));
const fields = [
  { key: "tier", label: "Tier", options: AWARD_TIERS.map((tier) => [String(tier.tier), tier.name]) },
  { key: "scope", label: "Geographic scope", options: scopes.map((scope) => [scope, scope]) },
  { key: "participant", label: "Eligible participant type", options: participants.map((type) => [type, NOMINEE_TYPE_LABELS[type]]) },
  { key: "status", label: "Current status", options: AWARD_STATUSES.map((status) => [status, status]) },
];

export default function CategoryMasterIndex() {
  const [query, setQuery] = useSearchParams();
  const value = (key: string) => query.get(key) ?? "";
  const setFilter = (key: string, selected: string) => {
    const next = new URLSearchParams(query);
    if (selected) next.set(key, selected);
    else next.delete(key);
    setQuery(next, { replace: true });
  };
  const now = Date.now();
  const term = value("q").trim().toLowerCase();
  const awards = AWARD_DIRECTORY.filter((award) =>
    (!term || award.name.toLowerCase().includes(term)) &&
    (!value("tier") || String(award.tier) === value("tier")) &&
    (!value("scope") || award.scope === value("scope")) &&
    (!value("participant") || award.registry?.nomineeTypes.some((type) => type === value("participant"))) &&
    (!value("status") || getAwardStatus(award, now) === value("status")),
  );

  return (
    <div className="container mx-auto px-4 py-12 text-ivory">
      <Helmet>
        <title>{title + " | " + PROGRAMME.name}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={SITE_ORIGIN + "/awards/categories"} />
      </Helmet>
      <Link to="/awards" className="text-sm text-gold underline">Awards overview</Link>
      <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-4 text-ivory/80">{description}</p>
      <fieldset className="my-8 rounded-xl border border-gold/20 p-4">
        <legend className="px-2 font-semibold text-gold">Filter awards</legend>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="space-y-1 text-sm">
            <span>Search awards</span>
            <input type="search" value={value("q")} onChange={(event) => setFilter("q", event.target.value)}
              className="block w-full rounded-md border border-gold/25 bg-charcoal p-2 text-ivory" />
          </label>
          {fields.map(({ key, label, options }) => (
            <label key={key} className="space-y-1 text-sm">
              <span>{label}</span>
              <select value={value(key)} onChange={(event) => setFilter(key, event.target.value)}
                className="block w-full rounded-md border border-gold/25 bg-charcoal p-2 text-ivory">
                <option value="">All</option>
                {options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}
              </select>
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm text-ivory/75">Open and Closed refer to the published nomination window.</p>
        <button type="button" onClick={() => setQuery({}, { replace: true })} className="mt-4 text-sm text-gold underline">
          Clear filters
        </button>
      </fieldset>
      <p role="status" className="mb-4 text-sm text-ivory/75">{awards.length} of {PROGRAMME.awardCount} awards</p>
      {awards.length ? <AwardDirectoryCards awards={awards} now={now} /> : <p>No awards match these filters.</p>}
    </div>
  );
}
