import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { pricingCards } from "@/lib/site";
import { SectionHeading } from "./section-heading";

const DELAYS = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3"];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="section-pad relative overflow-hidden bg-navy-950/60"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 grid-surface opacity-40 [mask-image:radial-gradient(ellipse_at_50%_40%,#000,transparent_78%)]"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Custom solutions,{" "}
              <span className="gradient-text">no surprise invoices</span>
            </>
          }
          description="Every engagement is scoped to the work involved. We quote after discovery, so pricing reflects your actual requirements rather than a generic package."
          align="center"
        />

        <div className="mt-12 grid items-start gap-5 lg:grid-cols-3">
          {pricingCards.map((card, index) => (
            <article
              key={card.name}
              data-reveal
              className={`reveal relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                card.featured
                  ? "border-cyan-400/35 bg-gradient-to-b from-brand-500/15 via-white/[0.04] to-transparent shadow-[0_40px_90px_-45px_rgba(43,107,255,0.9)]"
                  : "border-white/10 bg-white/[0.03] hover:border-cyan-400/25 hover:bg-white/[0.05]"
              } ${DELAYS[index % DELAYS.length]}`}
            >
              {card.featured ? (
                <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200">
                  <Sparkles className="h-3 w-3" />
                  Most chosen
                </span>
              ) : null}

              <h3 className="font-display text-lg font-semibold text-white">
                {card.name}
              </h3>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold tracking-tight text-white">
                  {card.price}
                </span>
                <span className="text-xs text-ink-400">{card.period}</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-300">
                {card.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                {card.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[13.5px] text-ink-200"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-400/15">
                      <Check className="h-2.5 w-2.5 text-cyan-300" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className={`mt-7 w-full ${card.featured ? "btn-primary" : "btn-ghost"}`}
              >
                {card.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>

        <p
          data-reveal
          className="reveal mt-8 text-center text-xs text-ink-400"
        >
          Detailed pricing is confirmed after a free discovery session — you
          receive a written quotation and delivery plan before anything begins.
        </p>
      </div>
    </section>
  );
}
