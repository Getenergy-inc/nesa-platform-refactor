import { SITE_ORIGIN } from "@/config/siteOrigin";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { UpcomingEventsSection } from "@/components/nesa/UpcomingEventsSection";

export default function UpcomingEventsPage() {
  return (
    <>
      <Helmet>
        <title>2026–2027 Programme | NESA-Africa</title>
        <meta
          name="description"
          content="NESA-Africa nomination, verified recognition, media and Online Recognition Programme dates."
        />
        <link rel="canonical" href={SITE_ORIGIN + "/upcoming-events"} />
      </Helmet>

      <div className="bg-charcoal min-h-screen">
        <div className="container pt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <UpcomingEventsSection />
      </div>
    </>
  );
}
