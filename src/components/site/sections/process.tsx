import { processSteps } from "@/lib/site";
import { SectionHeading } from "./section-heading";

const DELAYS = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3", "reveal-delay-4"];

export function Process() {
  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="glow-orb left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 bg-cyan-500/10"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Our Process"
          title={
            <>
              A disciplined path from{" "}
              <span className="gradient-text">idea to production</span>
            </>
          }
          description="Five stages, each with defined outcomes — so you always know what is being built, why it matters and what happens next."
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent lg:block"
          />

          <ol className="grid gap-5 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <li
                key={step.step}
                data-reveal
                className={`reveal group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.06] ${
                  DELAYS[index % DELAYS.length]
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/30 to-cyan-400/10 font-mono text-sm font-bold text-white ring-1 ring-white/10 transition-all duration-300 group-hover:from-brand-500/50 group-hover:to-cyan-400/25">
                    {step.step}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">
                    Stage {index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ink-300">
                  {step.body}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-white/8 pt-4">
                  {step.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[12px] text-ink-200"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
