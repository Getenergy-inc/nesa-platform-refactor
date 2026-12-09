import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage, EmptyPublicDirectory } from "@/components/lean/PublicInformationPage";

export default function Ambassadors() {
  return (
    <PublicInformationPage path="/ambassadors" title="Ambassadors"
      description="Ambassadors share verified information, encourage credible nominations and support education outreach."
      links={[{ label: "Contributor enquiries", href: "/contact?topic=volunteer" }]}>
      <LeanSection>
        <p>Ambassadors cannot sell awards, guarantee recognition, collect unauthorised fees or judge entries.</p>
      </LeanSection>
      <LeanSection title="Appointments and territories"><EmptyPublicDirectory /></LeanSection>
    </PublicInformationPage>
  );
}
