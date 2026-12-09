import "@/features/landing/editorial/editorial.css";
import { VolunteerBandSection } from "@/features/landing/editorial/VolunteerBandSection";
import { LeanHero, LeanSection, LeanCtas } from "@/components/lean/LeanPage";
import { NOMINATION_RECOGNITION_FAQ } from "@/config/pageFAQs";
import { SCHOOL_SUPPORT_ACTIONS } from "@/config/schoolSupport";
import { NO_PUBLIC_VOTING, PUBLICATION_PENDING } from "@/config/programme";
import { PUBLIC_ACTIONS_2026 } from "@/config/publicActions2026";
import { ParticipationInterestForm } from "@/components/school-support/ParticipationInterestForm";
import { RecognitionIntegrityLine } from "@/components/nesa/SiteWideContent2026";

const BLOCKS = [
  { title: "Nominate", body: "Know an education enabler? Tell us.", button: "Nominate", href: PUBLIC_ACTIONS_2026.nominate.href },
  { title: "Support a school", body: "EduAid-Africa education-support intake.", button: SCHOOL_SUPPORT_ACTIONS.nominate.shortLabel, href: SCHOOL_SUPPORT_ACTIONS.nominate.href },
  { id: "volunteer", title: "Volunteer", body: "Give time to research, media or school support.", button: "Volunteer", href: "/contact?topic=volunteer" },
  { id: "chapters", title: "Start or join a chapter", body: "Chapter enquiries.", button: "Start or join a chapter", href: "/contact?topic=chapter" },
  { title: "Partner or sponsor", body: "Back a school, a region or the programme.", button: "Sponsor or Partner", href: "/sponsors" },
  { title: "Learn with the Academy", body: "Courses for teachers, volunteers and young people.", button: "Learn with the Academy", href: "#academy" },
];
export default function GetInvolvedPage() {
  return <main id="main-content">
    <LeanHero title="Choose how you help" path="/get-involved" seoTitle="Get Involved With NESA-Africa and EduAid-Africa" description="Nominate, support a school, volunteer, join a chapter, partner or learn with the Academy." />
    <LeanSection title={NOMINATION_RECOGNITION_FAQ.title}><p>{NO_PUBLIC_VOTING} No AGC or Afri-Gold Coin voting.</p><LeanCtas ctas={[{ label: NOMINATION_RECOGNITION_FAQ.title, href: "/faqs#nomination-and-recognition-process" }]} /></LeanSection>
    {BLOCKS.map((block, index) => <LeanSection key={block.title} id={block.id} title={block.title} tone={index % 2 ? "dark" : "light"}><p>{block.body}</p><LeanCtas ctas={[{ label: block.button, href: block.href, primary: true }]} /></LeanSection>)}
    <LeanSection id="academy" title="EduAid-Africa Academy" tone="dark">
      <p>Training and professional development.</p>
      <p>{PUBLICATION_PENDING}</p>
      <h3 className="mb-4 font-display text-xl">Register interest</h3><ParticipationInterestForm kind="academy" />
    </LeanSection>
    <div className="nesa-ed"><VolunteerBandSection /></div><RecognitionIntegrityLine />
  </main>;
}
