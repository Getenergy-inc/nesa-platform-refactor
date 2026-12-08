import { Helmet } from "react-helmet-async";
import { SITE_ORIGIN } from "@/config/siteOrigin";
import { NO_RECIPIENT_LIST, PROGRAMME, TERMINOLOGY } from "@/config/programme";

export default function Winners() {
  return (
    <section className="container mx-auto px-4 py-12">
      <Helmet>
        <title>{TERMINOLOGY.recognitionRecipients + " | " + PROGRAMME.name}</title>
        <meta name="description" content={NO_RECIPIENT_LIST} />
        <link rel="canonical" href={SITE_ORIGIN + "/awards/winners"} />
      </Helmet>
      <h1 className="font-display text-3xl">{TERMINOLOGY.recognitionRecipients}</h1>
      <p className="mt-4">{NO_RECIPIENT_LIST}</p>
    </section>
  );
}
