import { LeanCtas, LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { ECOSYSTEM_ROLES } from "@/config/ecosystemPublic";
import { DEFAULT_PAGE_DESCRIPTION } from "@/config/publicCopy2026";
import { PROGRAMME, PROGRAMME_PUBLIC_NOTICE, PUBLICATION_PENDING } from "@/config/programme";

const recognition = ECOSYSTEM_ROLES[1];

export default function Programs() {
  return (
    <PublicInformationPage path="/programs" title="Programme Directory"
      links={[{ label: "Education Ecosystem", href: "/ecosystem" }]}>
      <LeanSection title={recognition.name}>
        <p>{recognition.purpose}</p>
        <dl className="space-y-2">
          <div><dt className="font-semibold">Owner</dt><dd>{PROGRAMME.host}</dd></div>
          <div><dt className="font-semibold">Current status</dt><dd>{PROGRAMME_PUBLIC_NOTICE}</dd></div>
          <div><dt className="font-semibold">Geographic scope</dt><dd>{DEFAULT_PAGE_DESCRIPTION}</dd></div>
        </dl>
        <LeanCtas ctas={[{ label: "Explore the Awards", href: recognition.href }]} />
      </LeanSection>
      <LeanSection title="Additional programme records"><p>{PUBLICATION_PENDING}</p></LeanSection>
    </PublicInformationPage>
  );
}
