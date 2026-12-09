import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage, EmptyPublicDirectory } from "@/components/lean/PublicInformationPage";

export default function NESATV() {
  return (
    <PublicInformationPage path="/media/tv" title="NESA-Africa TV" description="Weekly education news and interviews."
      links={[{ label: "Watch Published Programmes", href: "/videos" }, { label: "Media Enquiries", href: "/contact?topic=media" }]}>
      {["Scheduled", "Recorded", "Published"].map(status => (
        <LeanSection key={status} title={status}><EmptyPublicDirectory /></LeanSection>
      ))}
    </PublicInformationPage>
  );
}
