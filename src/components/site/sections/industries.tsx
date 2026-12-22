import { industries } from "@/lib/site";
import { Icon } from "../icon";
import { SectionHeading } from "./section-heading";

const DELAYS = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3", "reveal-delay-4"];

export function Industries() {
  return (
    <section id="industries" className="section-pad relative overflow-hidden bg-navy-950/60">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid-surface opacity-50 [mask-image:radial-gradient(ellipse_at_50%_50%,#000,transparent_75%)]"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Industries We Serve"
          title={
            <>
              Sector-aware engineering for{" "}
              <span className="gradient-text">regulated operations</span>
            </>
          }
          description="Every industry has its own workflow constraints, compliance requirements and unit economics. We design around them instead of forcing a generic template."
          align="center"
        />

        <div className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <article
              key={industry.title}
              data-reveal
              className={`reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.06] ${
                DELAYS[index % DELAYS.length]
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-cyan-400/20">
                <Icon name={industry.icon} className="h-5 w-5 text-cyan-300" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-white">
                {industry.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-300">
                {industry.body}
              </p>
            </article>
          ))}

          <article
            data-reveal
            className="reveal reveal-delay-4 flex flex-col justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-5 text-center"
          >
            <p className="font-display text-base font-semibold text-white">
              Another sector?
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-300">
              Our architecture is domain-agnostic. Tell us how your operation
              runs and we will design around it.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
