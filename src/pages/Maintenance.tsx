import { Helmet } from "react-helmet-async";
import { MAINTENANCE_NOTICE } from "@/config/publicSiteNotices";

export default function Maintenance() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-charcoal px-6 text-ivory">
      <Helmet>
        <title>Service temporarily unavailable | NESA-Africa</title>
        <meta name="description" content={MAINTENANCE_NOTICE} />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <h1 className="max-w-lg text-center font-display text-2xl">{MAINTENANCE_NOTICE}</h1>
    </main>
  );
}
