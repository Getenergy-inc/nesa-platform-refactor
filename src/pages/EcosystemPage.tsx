import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { ECOSYSTEM_ROLES } from "@/config/ecosystemPublic";

export default function EcosystemPage() {
  return (
    <PublicInformationPage path="/ecosystem" title="Education Ecosystem"
      description="Participation in one programme does not guarantee recognition in another.">
      <LeanSection>
        <dl className="grid gap-4 sm:grid-cols-2">
          {ECOSYSTEM_ROLES.map(({ name, purpose }) => (
            <div key={name} className="rounded-lg border border-gold/25 p-5">
              <dt className="font-semibold text-ivory">{name}</dt><dd className="mt-2">{purpose}</dd>
            </div>
          ))}
        </dl>
      </LeanSection>
    </PublicInformationPage>
  );
}
