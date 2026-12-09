import { Link, useSearchParams } from "react-router-dom";
import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { GoogleFormDisplay } from "@/components/nominate/GoogleFormDisplay";
import { RMSA_REGIONAL_FORMS, getRmsaRegionFormBySlug } from "@/config/nomination/rmsaRegionalForms";
import { SCHOOL_SUPPORT_ACTIONS } from "@/config/schoolSupport";
import { PUBLICATION_PENDING } from "@/config/programme";

export default function NominateSchool() {
  const [params, setParams] = useSearchParams();
  const region = getRmsaRegionFormBySlug(params.get("region") ?? "");

  return (
    <PublicInformationPage path={SCHOOL_SUPPORT_ACTIONS.nominate.href} title={SCHOOL_SUPPORT_ACTIONS.nominate.label}
      description="This is an EduAid-Africa education-support intake, not a NESA-Africa award nomination."
      links={[{ label: "School support enquiries", href: "/contact?topic=school-support" }]}>
      <LeanSection title="School intake">
        <p>Submission begins school verification. Any support is subject to due diligence, available funds and written approval.</p>
        <p>Do not send passports, private identity documents or sensitive evidence through ordinary email.</p>
        <div className="max-w-md space-y-2">
          <label className="block font-semibold" htmlFor="school-intake-region">Region</label>
          <select id="school-intake-region" value={region?.slug ?? ""} className="w-full rounded border border-gold/40 bg-background p-2"
            onChange={(event) => {
              const next = new URLSearchParams(params);
              if (event.target.value) next.set("region", event.target.value);
              else next.delete("region");
              setParams(next);
            }}>
            <option value="">Select a region</option>
            {RMSA_REGIONAL_FORMS.map(({ slug, region: label }) => <option key={slug} value={slug}>{label}</option>)}
          </select>
        </div>
        {region && (region.status === "Active" && region.formPublicUrl && region.formEmbedUrl ? (
          <GoogleFormDisplay title={region.region + " — Special Needs School Nomination"} status={region.status}
            formPublicUrl={region.formPublicUrl} formEmbedUrl={region.formEmbedUrl}
            prefillHints={[{ label: "Region", value: region.region }]} />
        ) : <p role="status">{PUBLICATION_PENDING}</p>)}
      </LeanSection>
      <LeanSection title="School intake privacy notice, eligibility criteria and status updates">
        <p>{PUBLICATION_PENDING}</p>
        <Link to="/policies#privacy" className="text-gold underline">Privacy Notice status</Link>
      </LeanSection>
    </PublicInformationPage>
  );
}
