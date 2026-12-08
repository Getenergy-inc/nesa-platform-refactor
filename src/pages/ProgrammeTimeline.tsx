import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PROGRAMME, TERMINOLOGY } from "@/config/programme";
import { CONTROLLED_TIMELINE, JUDGING_PREPARATION_NOTICE, PROGRAMME_MEDIA_PATH, TIMELINE_REVISED_ON } from "@/config/programmeSchedule2026";
import { SITE_ORIGIN } from "@/config/siteOrigin";

export function ProgrammeTimelineSchedule() {
  const revised = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(TIMELINE_REVISED_ON));
  return (
    <>
      <p className="mt-4 text-ivory/80">Last updated <time dateTime={TIMELINE_REVISED_ON}>{revised}</time>. Dates may change for integrity, safeguarding, security or technical readiness.</p>
      <ol className="mt-6 grid gap-3">
        {CONTROLLED_TIMELINE.map((stage) => (
          <li key={stage.when} className="rounded-xl border border-gold/20 bg-charcoal-light/40 p-4">
            <h3 className="font-semibold text-gold">{"isoDate" in stage ? <time dateTime={stage.isoDate}>{stage.when}</time> : stage.when}</h3>
            <p className="mt-1 text-ivory/80">{stage.detail}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

export default function ProgrammeTimeline() {
  return (
    <section className="container mx-auto max-w-4xl px-4 py-12 text-ivory">
      <Helmet>
        <title>{PROGRAMME.name + " Timeline"}</title>
        <meta name="description" content="The controlled NESA-Africa 2026 timeline for nomination reconciliation, preparation and the online recognition programme." />
        <link rel="canonical" href={SITE_ORIGIN + "/timeline"} />
      </Helmet>
      <h1 className="font-display text-4xl font-bold">{PROGRAMME.name} Timeline</h1>
      <p className="mt-5 text-ivory/80">The programme is designed around {PROGRAMME.independentJudges} independent judges and {PROGRAMME.nomineeResearchCorps} {TERMINOLOGY.nomineeResearchCorps} members.</p>
      <p className="mt-4 rounded-xl border border-gold/25 p-4">{JUDGING_PREPARATION_NOTICE}</p>
      <h2 className="mt-8 font-display text-2xl">Controlled schedule</h2>
      <ProgrammeTimelineSchedule />
      <Link to={PROGRAMME_MEDIA_PATH} className="mt-6 inline-block text-gold underline">Follow Programme Updates</Link>
    </section>
  );
}
