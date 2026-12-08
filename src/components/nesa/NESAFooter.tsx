import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import nesaStamp from "@/assets/nesa-stamp.jpeg";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";
import { FOOTER_INTEGRITY_NOTICE, FOOTER_MISSION } from "@/config/publicCopy2026";
import { PROGRAMME, PUBLICATION_PENDING } from "@/config/programme";
import { SITE_NAV, STANDARD_LINKS } from "@/config/siteNavigation";
import { trackNav } from "@/lib/analytics";

interface FooterLink {
  label: string;
  href?: string;
}

const nomination = { label: "Nominate", href: PUBLIC_ACTIONS_2026.nominate.href };
const sectionLinks = (...labels: string[]) => labels.flatMap(
  (label) => SITE_NAV.filter((item) => item.label === label),
);
const SECTIONS: { title: string; links: FooterLink[] }[] = [
  { title: "Programme", links: [...sectionLinks("About", "Awards"), nomination, ...sectionLinks("Nominees", "NRC & Judging", "2026 Programme")] },
  { title: "Participate", links: sectionLinks("Partners", "Get Involved", "Media", "Contact") },
  { title: "Standards", links: [
    STANDARD_LINKS.privacy, STANDARD_LINKS.consent, STANDARD_LINKS.safeguarding,
    STANDARD_LINKS.accessibility, { ...STANDARD_LINKS.complaints, label: "Complaints" },
    { ...STANDARD_LINKS.terms, label: "Terms" },
  ] },
];

function FooterNavLink({ section, link }: { section: string; link: FooterLink }) {
  if (!link.href) {
    return (
      <span className="text-white/70">
        {link.label}<span className="block text-xs text-white/60">{PUBLICATION_PENDING}</span>
      </span>
    );
  }

  const href = link.href;
  const className = "rounded text-white/70 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";
  const onClick = () => trackNav("footer_click", { section, label: link.label, href });
  return href === nomination.href
    ? <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>{link.label}</a>
    : <Link to={href} onClick={onClick} className={className}>{link.label}</Link>;
}

export function NESAFooter() {
  return (
    <footer className="border-t border-gold/20 bg-charcoal pb-24 xl:pb-8" aria-labelledby="footer-heading">
      <div className="container mx-auto px-4 pt-10 md:pt-14">
        <div className="mb-8 flex flex-wrap items-start gap-5">
          <img src={nesaStamp} alt="NESA-Africa" width={52} height={52} loading="lazy" decoding="async" className="h-auto w-12 object-contain" />
          <div className="max-w-3xl space-y-3">
            <h2 id="footer-heading" className="font-display text-lg font-semibold text-gold md:text-xl">
              NESA-Africa — {PROGRAMME.publicIdentity}
            </h2>
            <p className="text-sm text-white/80">{FOOTER_MISSION}</p>
            <p className="text-sm leading-relaxed text-white/70"><strong>Integrity notice:</strong> {FOOTER_INTEGRITY_NOTICE}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-10">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <details className="group border-t border-gold/10 md:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold text-white">
                  {section.title}
                  <ChevronDown className="h-4 w-4 text-gold transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <nav aria-label={section.title} className="flex flex-col gap-2.5 pb-4 text-left">
                  {section.links.map((link) => <FooterNavLink key={link.label} section={section.title} link={link} />)}
                </nav>
              </details>
              <div className="hidden md:block">
                <h3 className="mb-4 text-sm font-semibold text-white">{section.title}</h3>
                <nav aria-label={section.title} className="flex flex-col gap-2.5 text-sm">
                  {section.links.map((link) => <FooterNavLink key={link.label} section={section.title} link={link} />)}
                </nav>
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default NESAFooter;
