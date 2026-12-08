import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import stageBackdrop from "@/assets/nesa-stage-backdrop.jpg";
import { PROGRAMME } from "@/config/programme";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";
import { HOME_TITLE, HOMEPAGE_TRUST_LINE } from "@/config/publicCopy2026";
import { trackEvent } from "@/lib/analytics";

export function EditorialHero() {
  const nomination = PUBLIC_ACTIONS_2026.nominate;

  return (
    <section className="ed-hero" aria-labelledby="ed-hero-heading">
      <div className="ed-hero-photo" aria-hidden="true"><img src={stageBackdrop} alt="" /></div>
      <div className="ed-hero-content">
        <div className="ed-badge">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {PROGRAMME.name}
        </div>
        <h1 id="ed-hero-heading" className="ed-hero-headline">{HOME_TITLE}</h1>
        <p className="ed-hero-sub">
          {PROGRAMME.publicIdentity} identify, document and recognise people and institutions whose verified work is expanding education access, quality, inclusion, innovation and opportunity across Africa.
        </p>
        <div className="ed-hero-cta-row">
          <a
            href={nomination.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ed-btn-primary"
            onClick={() => trackEvent("hero_cta_click", { slot: "primary", href: nomination.href, surface: "home" })}
          >
            {nomination.label}
          </a>
          <Link
            to="/awards#how"
            className="ed-btn-ghost"
            onClick={() => trackEvent("hero_cta_click", { slot: "secondary", href: "/awards#how", surface: "home" })}
          >
            How Recognition Works
          </Link>
        </div>
        <p className="mt-5 text-sm font-medium text-ivory/85">{HOMEPAGE_TRUST_LINE}</p>
      </div>
    </section>
  );
}

export default EditorialHero;
