import { Link } from "react-router-dom";
import { AboutSeo } from "@/pages/about/AboutSeo";
import { AboutSealHero } from "@/pages/about/AboutSharedBlocks";
import { FUTURE_PROGRAMME_NOTICE, PUBLICATION_PENDING } from "@/config/programme";

export default function AboutCycle2028_2030() {
  return (
    <>
      <AboutSeo title="About NESA-Africa 2028–2030" description={FUTURE_PROGRAMME_NOTICE} path="/about/nesa-africa-2028-2030" />
      <AboutSealHero
        title="About NESA-Africa 2028–2030"
        eyebrow="Proposed future programme evolution"
        positioning={FUTURE_PROGRAMME_NOTICE}
        cyclePhase={PUBLICATION_PENDING}
        primaryCta={{ label: "Compare with 2026 cycle", href: "/about/nesa-africa-2026", icon: "read" }}
      />
      <section className="container mx-auto px-4 py-8 text-center">
        <Link className="text-gold underline" to="/about#vision-2035">Read the SCEF Vision 2035 roadmap</Link>
      </section>
    </>
  );
}
