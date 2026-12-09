import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { PUBLICATION_PENDING } from "@/config/programme";

export default function ChaptersConsolidated() {
  return (
    <PublicInformationPage path="/chapters" title="Local Chapters"
      links={[
        { label: "Chapter enquiries", href: "/contact?topic=chapter" },
        { label: "Join a local chapter", href: "/chapters/join" },
      ]}>
      <LeanSection title="Chapter authority">
        <p>A chapter cannot open accounts, enter agreements or commit NESA-Africa without approval.</p>
      </LeanSection>
      <LeanSection title="Chapter purpose, formation requirements and reporting">
        <p>{PUBLICATION_PENDING}</p>
      </LeanSection>
    </PublicInformationPage>
  );
}
