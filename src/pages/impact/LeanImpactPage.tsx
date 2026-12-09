import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { PROGRAMME, PUBLICATION_PENDING } from "@/config/programme";
import { SCHOOL_SUPPORT_ACTIONS } from "@/config/schoolSupport";

export default function LeanImpactPage() {
  return (
    <PublicInformationPage path="/impact" title="From Recognition to Education Action"
      description={`Preserve credible records, share learning, connect education enablers and support access and inclusion through the wider ${PROGRAMME.hostShortName}/EduAid-Africa ecosystem.`}
      links={[
        { label: SCHOOL_SUPPORT_ACTIONS.nominate.shortLabel, href: SCHOOL_SUPPORT_ACTIONS.nominate.href },
        { label: "Education Ecosystem", href: "/ecosystem" },
      ]}>
      <LeanSection title="Impact reporting"><p>{PUBLICATION_PENDING}</p></LeanSection>
    </PublicInformationPage>
  );
}
