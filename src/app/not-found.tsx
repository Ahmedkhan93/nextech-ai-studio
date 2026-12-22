import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div
        aria-hidden="true"
        className="glow-orb left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 bg-brand-600/20"
      />
      <div className="container-page relative text-center">
        <p className="font-mono text-sm tracking-[0.3em] text-cyan-300">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          This page went off the grid
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink-300">
          The page you are looking for does not exist or has been moved. Let us
          get you back on track.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Back to home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="#contact" className="btn-ghost">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
