import { Link } from "react-router-dom";
import { LeanSection } from "@/components/lean/LeanPage";
import { PublicInformationPage } from "@/components/lean/PublicInformationPage";

const sections = [
  { id: "news", label: "NESA-Africa TV", href: "/media/tv" },
  { id: "events", label: "Webinars", href: "/media/webinars" },
  { id: "radio", label: "Podcasts", href: "/media/podcast" },
  { id: "stories", label: "Films and nominee stories", href: "/videos" },
  { id: "press", label: "Press resources", href: "/contact?topic=media" },
];

export default function MediaHubConsolidated() {
  return (
    <PublicInformationPage path="/media" title="Education Impact in View"
      description="NESA-Africa Media documents education ideas, contributions and learning. Media participation does not influence judging.">
      <LeanSection>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map(({ id, label, href }) => (
            <li key={id} id={id} className="scroll-mt-28 rounded-lg border border-gold/30 p-5">
              <Link to={href} className="font-semibold text-gold underline">{label}</Link>
            </li>
          ))}
        </ul>
        <nav aria-label="More media">
          <Link id="features" className="mr-5 text-gold underline" to="/trending">Education Stories and Updates</Link>
          <Link id="interviews" className="text-gold underline" to="/media/tv">Interviews</Link>
        </nav>
      </LeanSection>
    </PublicInformationPage>
  );
}
