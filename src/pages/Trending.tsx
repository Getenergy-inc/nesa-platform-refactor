import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage, EmptyPublicDirectory } from "@/components/lean/PublicInformationPage";
import { PUBLICATION_PENDING } from "@/config/programme";

export default function Trending() {
  return (
    <PublicInformationPage path="/trending" title="Education Stories and Updates"
      links={[{ label: "Education Impact in View", href: "/media" }]}>
      <LeanSection title="Selection and publication dates"><p>{PUBLICATION_PENDING}</p></LeanSection>
      <LeanSection><EmptyPublicDirectory /></LeanSection>
    </PublicInformationPage>
  );
}
