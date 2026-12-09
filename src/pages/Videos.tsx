import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage, EmptyPublicDirectory } from "@/components/lean/PublicInformationPage";

export default function Videos() {
  return (
    <PublicInformationPage path="/videos" title="Videos" description="Authorised NESA-Africa videos."
      links={[{ label: "NESA-Africa TV", href: "/media/tv" }]}>
      <LeanSection><EmptyPublicDirectory /></LeanSection>
    </PublicInformationPage>
  );
}
