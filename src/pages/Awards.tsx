import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TIER_PRESENTATION_2026 } from "@/features/tiers/TierContent2026";
import { AWARD_DIRECTORY, AWARD_TIER_PAGES } from "@/config/awardDirectory2026";
import { AWARD_TIERS, PROGRAMME, TERMINOLOGY } from "@/config/programme";
import { AWARDS_DESCRIPTION, AWARDS_TITLE, CERTIFICATES_NOTICE, NOMINATION_REVIEW_STEPS } from "@/config/publicCopy2026";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";
import { SITE_ORIGIN } from "@/config/siteOrigin";
import {
  CERTIFICATE_RELEASE_LABEL, ICON_JUDGING_CLOSE_LABEL, NOMINATIONS_CLOSE_LABEL, NOMINATION_WINDOW_LABEL,
} from "@/config/nominationWindows2026";
import { PROGRAMME_END_LONG_LABEL } from "@/config/programme";
import africanSchoolImage from "@/assets/african-school-classroom.jpg";
import { trackEvent } from "@/lib/analytics";

const TIMELINE = [
  ["Nominations open", NOMINATION_WINDOW_LABEL],
  ["Icon judging closes", ICON_JUDGING_CLOSE_LABEL],
  ["Online Programme", PROGRAMME_END_LONG_LABEL],
  ["Certificates from", CERTIFICATE_RELEASE_LABEL],
  ["Tiers 2–4 nominations close", NOMINATIONS_CLOSE_LABEL],
] as const;

export default function AwardsPage() {
  const nomination = PUBLIC_ACTIONS_2026.nominate;
  const title = `${AWARDS_TITLE} | ${PROGRAMME.name}`;
  const canonical = `${SITE_ORIGIN}/awards`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={AWARDS_DESCRIPTION} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={AWARDS_DESCRIPTION} />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={AWARDS_DESCRIPTION} />
      </Helmet>
      <div className="min-h-screen bg-charcoal text-white">
        <section className="relative flex min-h-[75vh] items-center overflow-hidden" aria-labelledby="awards-title">
          <div className="absolute inset-0">
            <img src={africanSchoolImage} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/50" />
          </div>
          <div className="container relative z-10 mx-auto px-4 py-20 lg:py-28">
            <div className="max-w-4xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-medium text-gold">
                <Trophy className="h-4 w-4" aria-hidden /> {PROGRAMME.name}
              </div>
              <motion.h1
                id="awards-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-4 font-display text-4xl font-bold leading-tight text-ivory md:text-5xl lg:text-6xl"
              >
                {AWARDS_TITLE}
              </motion.h1>
              <p className="mb-8 max-w-2xl text-base leading-relaxed text-ivory/75 md:text-lg">{AWARDS_DESCRIPTION}</p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-gold px-8 font-semibold text-charcoal hover:bg-gold-dark">
                  <a href={nomination.href} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("awards_cta_click", { section: "hero", destination: nomination.href })}>
                    {nomination.label}<ArrowRight className="ml-2 h-5 w-5" aria-hidden />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-gold/40 px-8 text-gold hover:bg-gold/10">
                  <a href="#architecture">Explore the Awards</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <span id="pillars" className="block scroll-mt-32" aria-hidden />
        <section id="architecture" className="container mx-auto scroll-mt-32 px-4 py-14 md:py-20" aria-label="Recognition tiers">
          <div className="grid gap-5 md:grid-cols-2">
            {AWARD_TIERS.map((tier) => {
              const presentation = TIER_PRESENTATION_2026.find((item) => item.tier === tier.tier);
              if (!presentation) return null;
              const name = tier.tier === 4 ? TERMINOLOGY.goldBlueGarnet : tier.name;

              return (
                <article key={tier.slug} className="flex flex-col overflow-hidden rounded-2xl border border-gold/20 bg-charcoal-light/60">
                  <img src={presentation.image} alt="" loading="lazy" decoding="async" className="aspect-[16/8] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-2xl text-ivory">Tier {tier.tier} — {name}</h2>
                    <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ivory/85">
                      {AWARD_DIRECTORY.filter((award) => award.tier === tier.tier).map((award) => (
                        <li key={award.slug}><Link to={award.href} className="underline decoration-gold/50 hover:text-gold">{award.name.replace(" - ", " — ")}.</Link></li>
                      ))}
                    </ol>
                    {tier.tier === 1 && <p className="mt-4 text-sm text-ivory/75">Each Icon field is reviewed through the participation pathways: Africans in Africa, Africans in the Diaspora and Friends of Africa.</p>}
                    {tier.tier === 2 && <p className="mt-4 text-sm text-ivory/75">Follower count alone is not education impact. There is no public vote in 2026.</p>}
                    <Link to={AWARD_TIER_PAGES[tier.tier].href} className="mt-auto pt-5 text-sm font-semibold text-gold hover:underline" aria-label={`Explore ${name}`}>Explore tier <ArrowRight className="inline h-4 w-4" aria-hidden /></Link>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 rounded-xl border border-gold/25 bg-gold/5 p-4 text-sm text-ivory/85">{CERTIFICATES_NOTICE}</p>
        </section>

        <section id="how" className="scroll-mt-32 border-y border-gold/15 bg-charcoal-light/30 py-14" aria-labelledby="awards-how">
          <div className="container mx-auto max-w-4xl px-4">
            <span id="eligibility" className="block scroll-mt-32" aria-hidden />
            <h2 id="awards-how" className="font-display text-3xl font-bold text-ivory">How Recognition Works</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-ivory/80">
              {NOMINATION_REVIEW_STEPS.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <Link to="/nominate#nomination-guide" data-preserve-nomination-route="true" className="mt-5 inline-block text-gold underline">Read the Nomination Guide</Link>
          </div>
        </section>

        <section id="timeline" className="scroll-mt-32 border-b border-gold/15 py-14" aria-labelledby="awards-timeline">
          <div className="container mx-auto max-w-5xl px-4 text-center">
            <h2 id="awards-timeline" className="font-display text-3xl font-bold text-ivory">Programme timeline</h2>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {TIMELINE.map(([label, value]) => (
                <div key={label} className="rounded-xl border border-gold/20 bg-white/[0.03] p-5">
                  <dt className="text-sm text-white/70">{label}</dt>
                  <dd className="mt-2 font-semibold text-gold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="subcategories" className="container mx-auto scroll-mt-32 px-4 py-12 text-center">
          <Button asChild variant="outline" className="border-gold/40 text-gold hover:bg-gold/10">
            <Link to="/awards/categories">Explore the Category Directory</Link>
          </Button>
          <Link to="/awards/winners" className="ml-4 inline-block text-gold underline">{TERMINOLOGY.recognitionRecipients}</Link>
        </section>
      </div>
    </>
  );
}
