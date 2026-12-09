import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";
import { PUBLICATION_PENDING } from "@/config/programme";
import { EDUAID_WEBINAR_SERIES_2026 } from "@/data/eduaidWebinarSeries2026";

export default function Webinars() {
  return (
    <PublicInformationPage path="/media/webinars" title="EduAid-Africa/NESA-Africa Webinars"
      description="Appearance does not imply recognition."
      links={[{ label: "Media Enquiries", href: "/contact?topic=media" }]}>
      <LeanSection title="Webinar timetable">
        <div className="grid gap-4 sm:grid-cols-2">
          {EDUAID_WEBINAR_SERIES_2026.map(({ id, title, isoDate, dateLabel }) => (
            <article key={id} className="space-y-2 rounded-lg border border-gold/25 p-5">
              <h3 className="font-semibold text-ivory">{title}</h3>
              <p>Planned · <time dateTime={isoDate}>{dateLabel}</time></p>
              <p>Time zone, speakers, viewing and accessibility information. {PUBLICATION_PENDING}</p>
            </article>
          ))}
        </div>
      </LeanSection>
    </PublicInformationPage>
  );
}
