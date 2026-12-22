import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Play,
  Zap,
  BrainCircuit,
  Database,
  ShieldCheck,
} from "lucide-react";
import { heroCapabilities, siteConfig, whatsappLink } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24">
      {/* background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-surface opacity-70 [mask-image:radial-gradient(ellipse_at_50%_0%,#000_10%,transparent_72%)]" />
        <div className="glow-orb -left-32 -top-24 h-[28rem] w-[28rem] bg-brand-600/25" />
        <div className="glow-orb right-[-10rem] top-10 h-[30rem] w-[30rem] bg-cyan-500/20" />
        <div className="glow-orb left-1/3 top-[26rem] h-80 w-80 bg-brand-500/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <div data-reveal className="reveal flex items-center gap-3">
              <span className="h-px w-8 shrink-0 bg-gradient-to-r from-cyan-400 to-transparent sm:w-12" />
              <p className="font-display text-[12px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-cyan-300 sm:text-[13px] sm:tracking-[0.24em]">
                {siteConfig.tagline}
              </p>
            </div>

            <div data-reveal className="reveal mt-6">
              <span className="eyebrow">
                <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />
                AI Implementation &amp; Automation Studio
              </span>
            </div>

            <h1
              data-reveal
              className="reveal reveal-delay-1 mt-6 font-display text-[2.6rem] font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.15rem]"
            >
              Transform Your Business{" "}
              <span className="gradient-text">With AI.</span>
            </h1>

            <p
              data-reveal
              className="reveal reveal-delay-2 mt-6 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg"
            >
              We help businesses implement AI, automate operations, build
              intelligent software and scale faster — from strategy and
              architecture to deployment and continuous optimisation.
            </p>

            <div
              data-reveal
              className="reveal reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link href="#contact" className="btn-primary">
                Book a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#services" className="btn-ghost">
                <Play className="h-4 w-4" />
                Explore Our Solutions
              </Link>
            </div>

            <p
              data-reveal
              className="reveal reveal-delay-4 mt-4 text-xs text-ink-400"
            >
              No obligation · Free initial consultation · Custom scope, no
              lock-in
            </p>

            <div
              data-reveal
              className="reveal reveal-delay-4 mt-10 flex flex-wrap gap-2"
            >
              {heroCapabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-ink-200"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>

          <HeroVisual />
        </div>
      </div>

      <div className="container-page relative mt-16 lg:mt-20">
        <div className="glass-card flex flex-col items-center justify-between gap-4 px-6 py-5 text-center sm:flex-row sm:text-left">
          <p className="flex items-center gap-2 text-sm text-ink-200">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            Start with a free working session on your highest-value process.
          </p>
          <a
            href={whatsappLink(
              `Hi ${siteConfig.shortName}, I'd like to book a free consultation.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-white"
          >
            Message us on WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div
      data-reveal
      className="reveal reveal-delay-2 relative mx-auto w-full max-w-lg lg:max-w-none"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-brand-500/15 via-transparent to-cyan-400/15 blur-2xl"
      />

      <div className="glass-card relative overflow-hidden rounded-[1.75rem] p-1.5 shadow-[0_40px_120px_-40px_rgba(11,29,73,0.9)]">
        <div className="rounded-[1.4rem] border border-white/10 bg-navy-900/90 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-cyan-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300">
                Automation pipeline
              </span>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-cyan-300">
              live
            </span>
          </div>

          <div className="mt-6 space-y-3">
            <PipelineRow
              icon={Database}
              label="Business data"
              meta="CRM · ERP · Sheets · Docs"
              tone="from-brand-500/30 to-brand-500/5"
            />
            <Connector />
            <PipelineRow
              icon={BrainCircuit}
              label="AI intelligence layer"
              meta="Agents · RAG · Automation"
              tone="from-cyan-400/30 to-cyan-400/5"
              active
            />
            <Connector />
            <PipelineRow
              icon={Zap}
              label="Automated workflows"
              meta="Approvals · Syncs · Alerts"
              tone="from-brand-400/25 to-brand-400/5"
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <p className="mt-2 text-[11px] leading-snug text-ink-300">
                Human-in-the-loop approvals
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <p className="mt-2 text-[11px] leading-snug text-ink-300">
                Measurable outcome tracking
              </p>
            </div>
          </div>

          <div className="mt-6 h-px w-full overflow-hidden rounded-full bg-white/5">
            <div className="shimmer-line h-full w-1/3 animate-[marquee_3.2s_linear_infinite]" />
          </div>
        </div>
      </div>

      <div className="glass-card float-slow absolute -bottom-6 -left-4 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15">
          <Zap className="h-4 w-4 text-cyan-300" />
        </span>
        <span className="text-xs leading-tight text-ink-200">
          Deploy, monitor
          <br />
          <span className="text-cyan-300">and optimise</span>
        </span>
      </div>
    </div>
  );
}

function PipelineRow({
  icon: IconCmp,
  label,
  meta,
  tone,
  active = false,
}: {
  icon: typeof Database;
  label: string;
  meta: string;
  tone: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border p-3.5 transition-colors ${
        active
          ? "border-cyan-400/30 bg-cyan-400/[0.06]"
          : "border-white/10 bg-white/[0.025]"
      }`}
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tone}`}
      >
        <IconCmp className="h-5 w-5 text-white" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-white">
          {label}
        </span>
        <span className="block truncate font-mono text-[11px] text-ink-400">
          {meta}
        </span>
      </span>
    </div>
  );
}

function Connector() {
  return (
    <div className="flex h-5 items-center justify-center">
      <span className="h-full w-px bg-gradient-to-b from-white/5 via-cyan-400/50 to-white/5" />
    </div>
  );
}
