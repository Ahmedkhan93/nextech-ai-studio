import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function Faq() {
  return (
    <section id="faq" className="section-pad relative">
      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Questions"
            title={
              <>
                Answers before you{" "}
                <span className="gradient-text">commit anything</span>
              </>
            }
            description="Still unsure about something? Send it over on WhatsApp and we will answer directly."
          />

          <div data-reveal className="reveal divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[15px] font-medium text-white transition-colors hover:bg-white/[0.03]">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-cyan-300 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="px-6 pb-6 text-sm leading-relaxed text-ink-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
