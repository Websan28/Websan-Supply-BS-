import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/site";

export function FaqSection() {
  return (
    <section id="faq" className="section-padding section-divider bg-white/50">
      <div className="container-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang biasanya muncul sebelum mulai order"
          description="FAQ ini membantu memangkas keraguan dan mempercepat keputusan untuk chat WhatsApp."
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-3xl gap-4">
          <Accordion type="single" collapsible className="grid gap-4">
            {faqs.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
