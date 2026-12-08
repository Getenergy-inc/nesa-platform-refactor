import { NO_RECIPIENT_LIST, TERMINOLOGY } from "@/config/programme";

export default function Winners() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h1 className="font-display text-3xl">{TERMINOLOGY.recognitionRecipients}</h1>
      <p className="mt-4">{NO_RECIPIENT_LIST}</p>
    </section>
  );
}
