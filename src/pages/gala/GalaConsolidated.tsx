import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROGRAMME_END_DATE, PROGRAMME_END_LABEL, PUBLICATION_PENDING } from "@/config/programme";
import { PROGRAMME_ACCESS_NOTICE, PROGRAMME_MEDIA_COPY, PROGRAMME_MEDIA_PATH, PROGRAMME_TICKETING_NOTICE, PROGRAMME_TITLE } from "@/config/programmeSchedule2026";
import { SITE_ORIGIN } from "@/config/siteOrigin";
import { downloadProgrammeCalendar } from "@/lib/programmeCalendar";

export default function GalaConsolidated() {
  const canonical = SITE_ORIGIN + PROGRAMME_MEDIA_PATH;
  return (
    <>
      <Helmet>
        <title>{PROGRAMME_TITLE}</title>
        <meta name="description" content={PROGRAMME_MEDIA_COPY} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={PROGRAMME_TITLE} />
        <meta property="og:description" content={PROGRAMME_MEDIA_COPY} />
        <meta property="og:url" content={canonical} />
      </Helmet>
      <section id="overview" className="border-b border-gold/15 bg-charcoal py-16 text-ivory md:py-24">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <time dateTime={PROGRAMME_END_DATE} className="text-sm font-semibold text-gold">{PROGRAMME_END_LABEL}</time>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">{PROGRAMME_TITLE}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-ivory/80">{PROGRAMME_MEDIA_COPY}</p>
          <p id="participation" className="mt-4 text-ivory/75">{PROGRAMME_TICKETING_NOTICE}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg"><a href="#broadcast">Follow Programme Updates</a></Button>
            <Button asChild size="lg" variant="outline"><Link to="/contact?subject=media">Media Enquiries</Link></Button>
            <Button size="lg" variant="outline" onClick={downloadProgrammeCalendar}><CalendarDays className="mr-2 h-4 w-4" aria-hidden />Add to calendar</Button>
          </div>
        </div>
      </section>
      <section id="icons" className="container mx-auto max-w-4xl scroll-mt-32 px-4 py-10 text-ivory">
        <h2 className="font-display text-3xl font-bold">Africa Education Icons</h2>
        <Link to="/awards/africa-education-icon" className="mt-4 inline-block text-gold underline">Explore the Icon fields</Link>
      </section>
      <section id="broadcast" className="scroll-mt-32 bg-charcoal-light/30 py-14 text-ivory">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="font-display text-3xl font-bold">Programme updates</h2>
          <p className="mt-4 text-ivory/80">{PROGRAMME_ACCESS_NOTICE}</p>
          <p className="mt-2 text-ivory/75">{PUBLICATION_PENDING}</p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link to="/contact?subject=programme" className="text-gold underline">Receive Programme Updates</Link>
            <Link to="/timeline" className="text-gold underline">2026 timeline</Link>
          </div>
        </div>
      </section>
      <section id="faq" className="container mx-auto max-w-4xl scroll-mt-32 px-4 py-10 text-ivory">
        <h2 className="font-display text-2xl">Is live participation open to the public?</h2>
        <p className="mt-3 text-ivory/80">Live participation is by invitation and operational approval.</p>
      </section>
    </>
  );
}
