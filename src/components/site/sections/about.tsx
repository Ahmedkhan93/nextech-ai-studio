import { aboutPillars } from "@/lib/site";
import { Icon } from "../icon";
import { SectionHeading } from "./section-heading";

const DELAYS = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3", "reveal-delay-4"];

export function About() {
  return (
    <section id="about" className="section-pad relative">
      <div
        aria-hidden="true"
        className="glow-orb -left-40 top-20 h-96 w-96 bg-brand-600/12"
      />
      <div className="container-page relative">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About NEXTECH"
              title={
                <>
                  We make AI a part of how{" "}
                  <span className="gradient-text">your business runs</span>
                </>
              }
              description="Most businesses don't fail on ambition — they fail on execution. Manual processes pile up, tools don't talk to each other, and every new idea gets absorbed by day-to-day operations."
            />

            <div data-reveal className="reveal reveal-delay-1 mt-8 space-y-5">
              <p className="body-copy">
                NEXTECH AI Automation Studio is a technology partner for
                organisations that want to move from manual work to intelligent,
                automated operations. We combine AI engineering, process
                automation and custom software development to design systems that
                do the work — not just promise it.
              </p>
              <p className="body-copy">
                We start by understanding the business: how work flows today,
                where time and money leak, and which outcomes actually move the
                needle. From there we build the solution, implement it alongside
                your team, and keep improving it with real performance data.
              </p>
              <p className="body-copy">
                The result is an operation that is faster, more consistent and
                far easier to scale — with technology your team genuinely
                understands and owns.
              </p>
            </div>

            <div
              data-reveal
              className="reveal reveal-delay-2 mt-9 flex flex-wrap gap-3"
            >
              {[
                "AI & automation strategy",
                "Custom engineering",
                "Production deployment",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3.5 py-1.5 text-xs font-medium text-cyan-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {aboutPillars.map((pillar, index) => (
              <article
                key={pillar.title}
                data-reveal
                className={`reveal glass-card group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.06] ${
                  DELAYS[index % DELAYS.length]
                }`}
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/25 to-cyan-400/10 ring-1 ring-white/10 transition-colors duration-300 group-hover:from-brand-500/40 group-hover:to-cyan-400/20">
                  <Icon name={pillar.icon} className="h-5 w-5 text-cyan-300" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-300">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
