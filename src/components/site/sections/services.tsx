import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/site";
import { Icon } from "../icon";
import { SectionHeading } from "./section-heading";

const DELAYS = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3", "reveal-delay-4"];

export function Services() {
  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="glow-orb right-[-12rem] top-24 h-[26rem] w-[26rem] bg-brand-600/12"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              Capabilities that turn operations into{" "}
              <span className="gradient-text">an advantage</span>
            </>
          }
          description="Seven focused service lines that can be deployed independently or combined into a single end-to-end automation programme."
          action={
            <Link href="#contact" className="btn-ghost">
              Scope your project
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              data-reveal
              className={`reveal group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/35 hover:bg-white/[0.06] hover:shadow-[0_30px_70px_-40px_rgba(43,107,255,0.9)] ${
                DELAYS[index % DELAYS.length]
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-500/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/25 to-cyan-400/10 ring-1 ring-white/10">
                <Icon name={service.icon} className="h-5.5 w-5.5 text-cyan-300" />
              </span>
              <h3 className="relative mt-5 font-display text-xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-ink-300">
                {service.body}
              </p>
              <ul className="relative mt-5 space-y-2 border-t border-white/8 pt-5">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-[13px] text-ink-200"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <article
            data-reveal
            className="reveal reveal-delay-4 flex flex-col justify-between rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-brand-500/15 via-navy-900/40 to-cyan-400/10 p-6"
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Not sure where to start?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-200">
                Share your workflow and we will map the fastest, lowest-risk
                route to automation in a free consultation.
              </p>
            </div>
            <Link
              href="#contact"
              className="btn-primary mt-6 w-full"
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
