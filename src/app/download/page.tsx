import Link from "next/link";
import { Download, ArrowLeft, Package } from "lucide-react";

export const metadata = {
  title: "Download deployment package",
};

export default function DownloadPage() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div
        aria-hidden="true"
        className="glow-orb left-1/2 top-0 h-[26rem] w-[26rem] -translate-x-1/2 bg-brand-600/20"
      />
      <div className="container-page relative">
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/25 to-cyan-400/10 ring-1 ring-white/10">
            <Package className="h-6 w-6 text-cyan-300" />
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Deployment package
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-300">
            The complete static build of the site, packaged for a direct upload
            to Cloudflare Pages. It contains the compiled HTML, CSS,
            JavaScript, self-hosted fonts, and the{" "}
            <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
              _headers
            </code>{" "}
            configuration file.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/downloads/nextech-ai-studio-deploy.zip"
              download
              className="btn-primary w-full sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download ZIP (718 KB)
            </a>
            <Link href="/" className="btn-ghost w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4" />
              Back to site
            </Link>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-ink-400">
            Cloudflare Pages → Create → Pages → Upload assets → drag this file
            into the upload box.
          </p>
        </div>
      </div>
    </section>
  );
}
