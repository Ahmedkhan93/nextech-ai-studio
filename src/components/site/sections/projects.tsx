import Link from "next/link";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { projects } from "@/lib/site";
import { Icon } from "../icon";
import { SectionHeading } from "./section-heading";

const DELAYS = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3"];

export function Projects() {
  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="glow-orb -left-32 bottom-0 h-96 w-96 bg-brand-600/12"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Featured Projects"
          title={
            <>
              Selected work across{" "}
              <span className="gradient-text">products and automation</span>
            </>
          }
          description="A selection of recent engagements. Detailed case studies — including screenshots, architecture notes and outcomes — will be published here as client sign-off is completed."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              data-reveal
              className={`reveal group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/30 hover:bg-white/[0.05] hover:shadow-[0_35px_80px_-45px_rgba(43,107,255,0.85)] ${
                DELAYS[index % DELAYS.length]
              }`}
            >
              <ProjectPlaceholder icon={project.icon} title={project.title} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-ink-400">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-300">
                  {project.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/8 bg-white/[0.04] px-2.5 py-1 text-[11px] text-ink-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-white"
                >
                  Discuss a similar build
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p
          data-reveal
          className="reveal mt-8 text-center text-xs text-ink-400"
        >
          Screenshots and full case studies are added as they are approved for
          publication.
        </p>
      </div>
    </section>
  );
}

function ProjectPlaceholder({ icon, title }: { icon: string; title: string }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-navy-900">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid-surface opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/20 blur-3xl"
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
          <Icon name={icon} className="h-6 w-6 text-cyan-300" />
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
          Screenshot placeholder
        </p>
        <p className="text-xs text-ink-300">{title}</p>
      </div>
      <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-navy-950/70 px-2 py-1 text-[10px] text-ink-400">
        <ImageOff className="h-3 w-3" />
        Awaiting real assets
      </div>
    </div>
  );
}
