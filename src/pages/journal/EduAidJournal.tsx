import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage, EmptyPublicDirectory } from "@/components/lean/PublicInformationPage";
import { PUBLICATION_PENDING } from "@/config/programme";
import { CORRECTIONS_PATH, CORRECTIONS_TITLE } from "@/config/publicSiteNotices";

export default function EduAidJournal() {
  return (
    <PublicInformationPage path="/journal" title="EduAid-Africa Journal"
      description="Documented education learning and impact."
      links={[{ label: CORRECTIONS_TITLE, href: CORRECTIONS_PATH }]}>
      <LeanSection title="Journal articles"><EmptyPublicDirectory /></LeanSection>
      <LeanSection title="Editorial and correction policies"><p>{PUBLICATION_PENDING}</p></LeanSection>
    </PublicInformationPage>
  );
}
