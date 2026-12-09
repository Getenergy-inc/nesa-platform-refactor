import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { DONATION_UNAVAILABLE } from "@/config/publicSiteNotices";

export default function Donate() {
  return (
    <PublicInformationPage path="/donate" title="Support Education Documentation and Access"
      description="Donations do not influence recognition.">
      <section className="container max-w-5xl px-4 py-12"><p>{DONATION_UNAVAILABLE}</p></section>
    </PublicInformationPage>
  );
}
