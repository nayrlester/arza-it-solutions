import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection({
  id = "faq",
  eyebrow = "// questions",
  title,
  description,
  items,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-t border-slate-200/80 bg-[#f8fafc] py-14 md:py-20"
      aria-labelledby={`${id}-heading`}
    >
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <p className="text-sm font-semibold tracking-wide text-[#fe4c1c]">
          {eyebrow}
        </p>
        <h2
          id={`${id}-heading`}
          className="mt-3 text-2xl font-extrabold tracking-tight text-[#0c1e3c] md:text-3xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {description}
          </p>
        ) : null}
        <Accordion type="single" collapsible className="mt-10 w-full space-y-2">
          {items.map((item, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="rounded-lg border border-slate-200/90 bg-white px-4 shadow-sm"
            >
              <AccordionTrigger className="text-left text-base font-semibold text-[#0c1e3c] hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
