import { Link } from "react-router-dom";
import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { CORRECTIONS_PATH, CORRECTIONS_TITLE } from "@/config/publicSiteNotices";

const requests = [
  ["Correct personal or profile information", "correction"],
  ["Withdraw consent", "privacy"],
  ["Report false evidence or impersonation", "false-evidence"],
  ["Report an actual, potential or perceived conflict", "conflict"],
  ["Report a privacy or safeguarding concern", "safeguarding"],
  ["Challenge a procedural error", "appeal"],
  ["Report certificate misuse", "certificate-misuse"],
];

export default function RequestCorrection() {
  return (
    <PublicInformationPage path={CORRECTIONS_PATH} title={CORRECTIONS_TITLE}>
      <LeanSection>
        <ul className="list-disc space-y-3 pl-5">
          {requests.map(([label, topic]) => (
            <li key={topic}><Link className="text-gold underline" to={`/contact?request=${topic}#contact-form-heading`}>{label}</Link></li>
          ))}
        </ul>
        <p>A procedural appeal does not guarantee eligibility, selection or recognition.</p>
      </LeanSection>
    </PublicInformationPage>
  );
}
