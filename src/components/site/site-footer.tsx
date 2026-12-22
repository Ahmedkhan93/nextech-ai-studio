import Link from "next/link";
import { Mail, MessageCircle, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { primaryNav, services, siteConfig, whatsappLink } from "@/lib/site";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  const year = 2025;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-950">
      <div className="glow-orb left-1/2 top-0 h-64 w-[38rem] -translate-x-1/2 bg-brand-600/10" />
      <div className="container-page relative py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-base font-bold tracking-[0.18em] text-white">
                  NEXTECH
                </span>
                <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.28em] text-cyan-300/80">
                  AI Automation Studio
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-300">
              {siteConfig.tagline} We help businesses implement AI, automate
              operations, build intelligent software and scale faster.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappLink(
                  `Hi ${siteConfig.shortName}, I'd like to talk about automating my business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !px-5 !py-2.5"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn-ghost !px-5 !py-2.5"
              >
                <Mail className="h-4 w-4" />
                Email us
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Navigate
            </h2>
            <ul className="mt-5 space-y-3">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-300 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.title}>
                  <Link
                    href="#services"
                    className="text-sm text-ink-300 transition-colors hover:text-cyan-300"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-ink-300">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <a
                  href={whatsappLink(
                    `Hi ${siteConfig.shortName}, I have a project enquiry.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
            <Link
              href="#contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-white"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
