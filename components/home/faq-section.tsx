import { SectionHeader } from "@/components/ui/section-header";

const faqs = [
  {
    question: "Can I reserve a vehicle before visiting?",
    answer:
      "Yes. We can help you hold a vehicle for a short period while you arrange inspection or confirm next steps.",
  },
  {
    question: "Do you support trade-in discussions?",
    answer:
      "Yes. If you have a car to sell or trade in, we can review the details and guide you on the process.",
  },
  {
    question: "Can I request more photos or a walkaround video?",
    answer:
      "Absolutely. We can share extra photos, interior details, and videos to help you make an informed decision before visiting.",
  },
];

export function FaqSection() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="FAQ"
          title="Clear answers for serious buyers"
          description="A smoother buying experience starts with good information. Here are a few of the questions we get most often."
        />

        <div className="mt-10 grid gap-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="surface-card rounded-[28px] p-6">
              <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                {faq.question}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--color-slate)]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
