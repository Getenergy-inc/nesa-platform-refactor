import { lazy } from "react";
import { Link } from "react-router-dom";
import { LocalizedSEO } from "@/components/seo/LocalizedSEO";
import { NESAFooter } from "@/components/nesa/NESAFooter";
import { NESAHeader } from "@/components/nesa/NESAHeader";
import { LazySection } from "@/components/ui/lazy-section";
import { MobileBottomActions } from "@/components/navigation/MobileBottomActions";
import { ScrollProgressIndicator } from "@/components/nesa/ScrollProgressIndicator";
import { BackToTopButton } from "@/components/ui/back-to-top";
import { FloatingFAQButton } from "@/components/nesa/PageFAQ";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";
import {
  DEFAULT_PAGE_DESCRIPTION, DEFAULT_PAGE_TITLE, HOME_INTEGRITY_STATEMENT,
  PROGRAMME_AT_A_GLANCE,
} from "@/config/publicCopy2026";
import { EditorialHero, GalaBandSection } from "./editorial";
import "./editorial/editorial.css";

const AwardPlaqueMotionSection = lazy(() => import("@/components/nesa/AwardPlaqueMotionSection"));

const ACTIVITIES = [
  ["Identify", "receive credible nominations from Africa, the Diaspora and Friends of Africa."],
  ["Verify", "check identity, contact details, consent and relevant evidence."],
  ["Document", "prepare neutral, source-based education-impact profiles."],
  ["Assess", "submit eligible dossiers to independent judges."],
  ["Recognise", "publish only approved recognition decisions."],
  ["Connect", "encourage learning, responsible visibility and education partnerships."],
] as const;

export function NESALandingPage() {
  const nomination = PUBLIC_ACTIONS_2026.nominate;

  return (
    <>
      <LocalizedSEO
        pathname="/"
        title={DEFAULT_PAGE_TITLE}
        description={DEFAULT_PAGE_DESCRIPTION}
        ogTitle={DEFAULT_PAGE_TITLE}
        ogDescription={DEFAULT_PAGE_DESCRIPTION}
      />
      <ScrollProgressIndicator />

      <div className="nesa-ed min-h-screen pb-16">
        <NESAHeader />
        <main id="main-content" tabIndex={-1} style={{ paddingTop: "var(--nesa-header-height, 120px)" }}>
          <EditorialHero />

          <section className="ed-wrap py-12 md:py-16" aria-labelledby="home-enablers">
            <h2 id="home-enablers" className="font-display text-3xl font-bold text-ivory md:text-4xl">
              Africa sees those enabling education
            </h2>
            <p className="mt-4 max-w-3xl text-ivory/80">
              Across Africa and beyond, educators, philanthropists, institutions, innovators, public leaders, artists, athletes, advocates and community organisations are helping learners overcome barriers. NESA-Africa brings credible work into view through nomination, consent, evidence review, structured research and independent assessment.
            </p>
          </section>

          <section className="border-y border-gold/15 bg-charcoal-light/30" aria-labelledby="home-activities">
            <div className="ed-wrap py-12 md:py-16">
              <h2 id="home-activities" className="font-display text-3xl font-bold text-ivory">What we do</h2>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ACTIVITIES.map(([title, description]) => (
                  <div className="rounded-xl border border-gold/20 bg-charcoal/50 p-5" key={title}>
                    <dt className="font-display text-xl font-semibold text-gold">{title}</dt>
                    <dd className="mt-2 text-ivory/75">{description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="ed-wrap py-12 md:py-16" aria-labelledby="home-glance">
            <h2 id="home-glance" className="font-display text-3xl font-bold text-ivory">2026 at a glance</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PROGRAMME_AT_A_GLANCE.map((fact) => (
                <li className="rounded-xl border border-gold/20 px-4 py-3 text-ivory/85" key={fact}>{fact}</li>
              ))}
            </ul>
          </section>

          <section className="border-y border-gold/15 bg-charcoal-light/30" aria-labelledby="home-integrity">
            <div className="ed-wrap py-12 md:py-16">
              <h2 id="home-integrity" className="font-display text-3xl font-bold text-ivory">Recognition cannot be bought</h2>
              <p className="mt-4 max-w-3xl text-ivory/80">{HOME_INTEGRITY_STATEMENT}</p>
            </div>
          </section>

          <LazySection><AwardPlaqueMotionSection /></LazySection>
          <GalaBandSection />
          <section className="ed-wrap py-12 text-center md:py-16" aria-labelledby="home-final-cta">
            <h2 id="home-final-cta" className="font-display text-3xl font-bold text-ivory">
              Help us document education impact responsibly
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={nomination.href} target="_blank" rel="noopener noreferrer" className="ed-btn-primary">{nomination.label}</a>
              <Link to="/nominate#nomination-guide" data-preserve-nomination-route="true" className="ed-btn-ghost">Read the Nomination Guide</Link>
            </div>
          </section>
        </main>
        <NESAFooter />
      </div>

      <BackToTopButton />
      <MobileBottomActions />
      <FloatingFAQButton />
    </>
  );
}

export default NESALandingPage;
