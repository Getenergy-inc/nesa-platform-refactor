import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage, EmptyPublicDirectory } from "@/components/lean/PublicInformationPage";
import { SPONSOR_FIREWALL } from "@/config/publicSiteNotices";

export default function SponsorsPartners() {
  return (
    <PublicInformationPage path="/sponsors" title="Partner for Credible Education Recognition"
      description="Research, technology, accessibility, media and programme-support opportunities."
      links={[{ label: "Partnership enquiries", href: "/contact?topic=partnership" }]}>
      <LeanSection>
        <p role="note" className="rounded-lg border-2 border-gold bg-gold/10 p-5 text-lg font-semibold text-ivory">{SPONSOR_FIREWALL}</p>
      </LeanSection>
      <LeanSection title="Confirmed partners"><EmptyPublicDirectory /></LeanSection>
      <LeanSection title="Historical partners"><EmptyPublicDirectory /></LeanSection>
    </PublicInformationPage>
  );
}
