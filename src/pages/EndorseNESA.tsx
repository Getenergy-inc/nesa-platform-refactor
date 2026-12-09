import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { HOME_INTEGRITY_STATEMENT } from "@/config/publicCopy2026";

export default function EndorseNESA() {
  return (
    <PublicInformationPage path="/get-involved/endorse-nesa-africa" title="Endorse NESA-Africa"
      description={HOME_INTEGRITY_STATEMENT}
      links={[{ label: "Partnership enquiries", href: "/contact?topic=partnership" }]} />
  );
}
