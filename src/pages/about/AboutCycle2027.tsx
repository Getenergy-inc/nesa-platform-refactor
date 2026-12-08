import { AboutSeo } from "@/pages/about/AboutSeo";
import { AboutSealHero } from "@/pages/about/AboutSharedBlocks";
import { FUTURE_PROGRAMME_NOTICE, PUBLICATION_PENDING } from "@/config/programme";

export default function AboutCycle2027() {
  return (
    <>
      <AboutSeo title="About NESA-Africa 2027" description={FUTURE_PROGRAMME_NOTICE} path="/about/nesa-africa-2027" />
      <AboutSealHero
        eyebrow="Proposed future programme evolution"
        title="About NESA-Africa 2027"
        positioning={FUTURE_PROGRAMME_NOTICE}
        cyclePhase={PUBLICATION_PENDING}
        primaryCta={{ label: "Compare with 2026 cycle", href: "/about/nesa-africa-2026", icon: "read" }}
      />
    </>
  );
}
