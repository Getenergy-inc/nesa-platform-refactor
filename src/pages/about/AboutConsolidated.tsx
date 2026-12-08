// About NESA-Africa — consolidated page (22-page architecture).
// Governance moved to its own /governance route.
//
// Density model: the About narrative is the page. SCEF, Vision 2035 and the FAQ
// are full documents that used to be stacked inline — they are now collapsed
// behind disclosures (nothing removed) and also reachable as standalone pages
// at /about/scef, /about/vision and /about/faq.
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import About from "@/pages/about/About";
import SCEF from "@/pages/about/SCEF";
import Vision2035 from "@/pages/about/Vision2035";
import FAQ from "@/pages/FAQ";
import "@/features/landing/editorial/editorial.css";
import { BoardOfAdvisorsSection } from "@/features/landing/editorial/BoardOfAdvisorsSection";
import { GovernanceFirewallSection } from "@/components/nesa/GovernanceFirewallSection";
import { FiveArmsTable } from "@/components/nesa/FiveArmsTable";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { PROGRAMME, PUBLICATION_PENDING } from "@/config/programme";
import { VISION_2035_INTRO } from "@/config/publicCopy2026";
import { RecognitionIntegrityLine } from "@/components/nesa/SiteWideContent2026";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "scef", label: "SCEF" },
  { id: "vision-2035", label: "Vision 2035" },
  { id: "faq", label: "FAQs" },
];

function Disclosure({
  id,
  eyebrow,
  title,
  line,
  standalone,
  children,
  defaultOpen = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  line: string;
  standalone: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash?.replace("#", "") === id) setOpen(true);
  }, [id]);

  return (
    <section id={id} className="scroll-mt-28 border-t border-gold/10 bg-charcoal">
      <div className="container mx-auto max-w-4xl px-4 py-16 md:py-20">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold font-semibold">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-ivory leading-tight">
          {title}
        </h2>
        <p className="mt-4 text-lg md:text-xl text-ivory/75 leading-snug max-w-2xl">{line}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2 text-sm font-medium text-gold hover:bg-gold/10 transition"
          >
            {open ? "Close" : "Read in full"}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          <a href={standalone} className="text-sm text-ivory/60 hover:text-gold underline">
            Open as its own page
          </a>
        </div>
      </div>
      {open && <div>{children}</div>}
    </section>
  );
}

export default function AboutConsolidated() {
  const { t } = useTranslation("pages");
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash?.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
    }
  }, []);

  return (
    <>
      <nav style={{ top: "var(--nesa-header-height, 120px)" }} aria-label="About sections" className="sticky z-30 bg-charcoal/95 backdrop-blur border-b border-gold/20 overflow-x-auto">
        <ul className="flex gap-4 px-4 py-3 text-sm whitespace-nowrap">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-white/80 hover:text-gold transition-colors">{s.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <RecognitionIntegrityLine />
      <section id="about"><About /></section>

      <Disclosure
        id="scef"
        eyebrow="Parent organisation"
        title={PROGRAMME.host}
        line={`${PROGRAMME.host} hosts NESA-Africa as its specialised education-recognition programme.`}
        standalone="/about/scef"
      >
        <SCEF embedded />
      </Disclosure>

      <section id="arms" className="scroll-mt-28 border-t border-gold/10 bg-charcoal"><div className="container mx-auto max-w-4xl px-4 py-16"><h2 className="mb-5 font-display text-3xl text-foreground">{t("fiveArms.title", "Five arms, one mission")}</h2><FiveArmsTable /></div></section>
      <div id="advisors" className="nesa-ed scroll-mt-28"><BoardOfAdvisorsSection /></div>

      <span id="vision" className="block scroll-mt-28" />
      <Disclosure
        id="vision-2035"
        eyebrow="Continental roadmap"
        title="Vision 2035"
        line={VISION_2035_INTRO}
        standalone="/about/vision-2035"
      >
        <Vision2035 embedded />
      </Disclosure>

      <Disclosure
        id="faq"
        eyebrow="Answers"
        title="Frequently Asked Questions"
        line="Eligibility, verification, nomination, judging and recognition — answered."
        standalone="/faqs"
      >
        <FAQ embedded />
      </Disclosure>

      <div id="governance" className="scroll-mt-28"><GovernanceFirewallSection /><div className="container mx-auto max-w-4xl space-y-4 px-4 pb-12"><p>{t("aboutPage.nrrcC", "The Nominee Research and Review Corps supports nomination completeness checks, contact verification, consent, interviews, evidence research, profile preparation, preliminary eligibility review and dossier organisation. The NRRC does not make the final Africa Education Icon recognition decisions. Eligible Icon dossiers proceed to the nine independent judges.")}</p><p>{t("aboutPage.conflictsC", "Conflicts of interest must be declared and managed. Sponsors, partners and donors have no role in judging.")}</p><p>{t("aboutPage.privacyC", "Private contact details, evidence and research records are protected. Public profiles remain subject to consent and verification.")}</p></div></div>
      <section id="partners" className="container mx-auto max-w-4xl scroll-mt-28 px-4 py-12">
        <h2 className="font-display text-2xl text-ivory">Partners</h2>
        <p className="mt-3 text-ivory/75">{PUBLICATION_PENDING}</p>
        <Link to="/sponsors" className="mt-3 inline-block text-gold underline">Partner for Credible Education Recognition</Link>
      </section>
    </>
  );
}
