import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { PUBLICATION_PENDING } from "@/config/programme";
import { CORRECTIONS_PATH, CORRECTIONS_TITLE } from "@/config/publicSiteNotices";

const documents = [
  ["privacy", "Privacy Notice"],
  ["cookies", "Cookie Notice"],
  ["terms", "Website Terms of Use"],
  ["nomination", "Nomination Terms"],
  ["consent", "Consent and Profile-Publication Policy"],
  ["research", "Research and Evidence Policy"],
  ["conflict", "Conflict-of-Interest and Recusal Policy"],
  ["complaints", "Complaints and Procedural Appeals Policy"],
  ["safeguarding", "Safeguarding Policy"],
  ["retention", "Data Retention, Correction and Deletion Policy"],
  ["certificates", "Certificate Correction and Revocation Policy"],
];

export default function Policies() {
  return (
    <PublicInformationPage path="/policies" title="Policy Library"
      links={[{ label: CORRECTIONS_TITLE, href: CORRECTIONS_PATH }]}>
      <LeanSection>
        <ul className="grid gap-4 sm:grid-cols-2">
          {documents.map(([id, title]) => (
            <li key={id} id={id} className="scroll-mt-28 rounded-lg border border-gold/25 p-5">
              <h2 className="font-semibold text-ivory">{title}</h2>
              <p className="mt-2">{PUBLICATION_PENDING}</p>
            </li>
          ))}
        </ul>
      </LeanSection>
    </PublicInformationPage>
  );
}
