import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";

export default function MovementPage() {
  return (
    <PublicInformationPage path="/movement" title="The Education Movement"
      description="The movement is public education advocacy."
      links={[
        { label: "Share verified information", href: "/trending" },
        PUBLIC_ACTIONS_2026.nominate,
        { label: "Join a webinar", href: "/media/webinars" },
        { label: "Support education action", href: "/impact" },
      ]} />
  );
}
