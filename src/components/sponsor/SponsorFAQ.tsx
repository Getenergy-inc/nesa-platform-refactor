import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SPONSOR_FIREWALL } from "@/config/publicSiteNotices";
import { PUBLICATION_PENDING } from "@/config/programme";

export function SponsorFAQ() {
  return (
    <section id="faq" className="container mx-auto max-w-4xl scroll-mt-28 px-4 py-12">
      <h2 className="font-display text-2xl text-gold">Sponsorship FAQs</h2>
      <Accordion type="single" collapsible>
        <AccordionItem value="independence">
          <AccordionTrigger>Can sponsorship influence recognition?</AccordionTrigger>
          <AccordionContent>{SPONSOR_FIREWALL}</AccordionContent>
        </AccordionItem>
        <AccordionItem value="opportunities">
          <AccordionTrigger>What opportunities are available?</AccordionTrigger>
          <AccordionContent>Research, technology, accessibility, media and programme support. {PUBLICATION_PENDING}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
