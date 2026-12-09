import { Link } from "react-router-dom";
import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { VolunteerApplicationNotice } from "@/components/volunteers/VolunteerApplicationNotice";
import { PUBLICATION_PENDING } from "@/config/programme";
import { VOLUNTEER_VACANCIES_2026 } from "@/data/volunteerVacancies2026";

export default function Vacancies() {
  return (
    <PublicInformationPage path="/vacancies" title="Volunteer opportunities">
      <LeanSection>
        <VolunteerApplicationNotice />
        <ul className="grid gap-4 sm:grid-cols-2">
          {VOLUNTEER_VACANCIES_2026.map(({ slug, title, role, commitment }) => (
            <li key={slug} className="space-y-2 rounded-lg border border-gold/25 p-5">
              <h2><Link className="font-semibold text-gold underline" to={`/volunteers/${slug}`}>{title}</Link></h2>
              <p>{role}</p>
              <p>{commitment}</p>
            </li>
          ))}
        </ul>
      </LeanSection>
      <LeanSection title="Other opportunities"><p>{PUBLICATION_PENDING}</p></LeanSection>
    </PublicInformationPage>
  );
}
