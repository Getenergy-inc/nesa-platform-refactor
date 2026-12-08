import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { NO_PUBLIC_VOTING, PUBLICATION_PENDING } from "@/config/programme";

interface FAQ {
  question: string;
  answer: string;
}

const FAQS: FAQ[] = [
  {
    question: "What is the GFAwzip Wallet used for?",
    answer:
      "It is the approved payment channel for authorised NESA-Africa, EduAid-Africa and SCEF transactions: sponsorship, merchandise, approved programme contributions and other authorised transactions.",
  },
  {
    question: "Are there voting credits in the wallet?",
    answer:
      NO_PUBLIC_VOTING,
  },
  {
    question: "Can a payment influence recognition?",
    answer:
      "Nomination is free. Sponsorship, donations, endorsements and media participation do not influence recognition decisions.",
  },
  {
    question: "What do I receive after payment?",
    answer:
      PUBLICATION_PENDING,
  },
  {
    question: "Who receives my money?",
    answer:
      "Each payment path is separated. NESA-Africa receives merchandise and sponsorship. EduAid-Africa receives education donations. SCEF receives membership sign-up and dues. The receiving organisation is shown before you pay.",
  },
  {
    question: "Where do I see my payment history?",
    answer: "Visit your wallet at /wallet to view your balance, payments and receipts.",
  },
];

export function GFAWzipFAQ() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

        </div>
      </div>
    </section>
  );
}
