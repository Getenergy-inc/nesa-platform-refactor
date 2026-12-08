import { AboutSeo } from "@/pages/about/AboutSeo";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Target } from "lucide-react";
import { PUBLICATION_PENDING } from "@/config/programme";
import { VISION_2035_INTRO, VISION_2035_PILLARS } from "@/config/publicCopy2026";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";

export default function Vision2035({ embedded = false }: { embedded?: boolean }) {
  const nomination = PUBLIC_ACTIONS_2026.nominate;
  const pillarsId = embedded ? "about-vision-pillars" : "vision-pillars";

  return (
    <div className="bg-charcoal">
      {!embedded && (
        <>
          <AboutSeo
            title="Vision 2035 | NESA-Africa"
            description={VISION_2035_INTRO}
            path="/about/vision-2035"
            breadcrumbs={[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Vision 2035", path: "/about/vision-2035" },
            ]}
          />
          <section className="bg-gradient-to-b from-charcoal to-charcoal/95 py-20 lg:py-28">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl">
                <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-primary">
                  <Target className="h-6 w-6" aria-hidden /> Strategic ambitions
                </div>
                <h1 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl">Vision 2035</h1>
                <p className="text-lg text-white/70">{VISION_2035_INTRO}</p>
              </div>
            </div>
          </section>
        </>
      )}

      <section className="border-t border-gold/15 py-12 lg:py-16" aria-labelledby={pillarsId}>
        <div className="container mx-auto px-4">
          <h2 id={pillarsId} className="mb-8 font-display text-3xl font-bold text-white">Strategic pillars</h2>
          <ol className="grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3">
            {VISION_2035_PILLARS.map((pillar) => (
              <li key={pillar}>
                <Card className="h-full border-white/10 bg-white/5">
                  <CardContent className="p-5 text-white/80">{pillar}</CardContent>
                </Card>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-white/70">Targets and planned milestones: {PUBLICATION_PENDING}</p>

          {!embedded && (
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild className="bg-primary text-primary-foreground">
                <a href={nomination.href} target="_blank" rel="noopener noreferrer">{nomination.label}</a>
              </Button>
              <Button asChild variant="outline" className="border-gold/30 text-gold hover:bg-gold/10">
                <Link to="/sponsors">Become a Partner</Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
