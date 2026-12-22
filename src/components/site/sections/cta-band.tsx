import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="container-page relative">
        <div
          data-reveal
          className="reveal relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-brand-600/25 via-navy-800/60 to-cyan-500/10 px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 grid-surface opacity-50 [mask-image:radial-gradient(ellipse_at_50%_0%,#000,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="glow-orb left-1/2 top-0 h-72 w-[32rem] -translate-x-1/2 bg-cyan-400/15"
          />

          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Build Smarter. <span className="gradient-text">Automate Everything.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-200 sm:text-base">
              A free consultation, a clear plan and an honest estimate — before
              a single line of code is written.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="#contact" className="btn-primary w-full sm:w-auto">
                Book a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink(
                  `Hi ${siteConfig.shortName}, I'd like to talk about automating my business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
