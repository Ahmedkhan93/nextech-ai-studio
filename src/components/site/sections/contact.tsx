"use client";

import { useState } from "react";
import {
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  ArrowRight,
  Check,
  Send,
} from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";
import { SectionHeading } from "./section-heading";

const interests = [
  "AI Agents",
  "Business Process Automation",
  "Custom Software Development",
  "AI Implementation",
  "SaaS Development",
  "AI Dashboards & Analytics",
  "Website & Application Development",
  "Something else",
];

type FormState = {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  company: "",
  interest: interests[0],
  message: "",
};

function buildMessage(form: FormState) {
  return [
    `New enquiry from the NEXTECH website`,
    ``,
    `Name: ${form.name || "-"}`,
    `Email: ${form.email || "-"}`,
    `Company: ${form.company || "-"}`,
    `Interest: ${form.interest}`,
    ``,
    `Project details:`,
    form.message || "-",
  ].join("\n");
}

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!form.email.trim()) {
      next.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please add a little more detail (10+ characters)";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const openWhatsApp = () => {
    if (!validate()) return;
    window.open(whatsappLink(buildMessage(form)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const openEmail = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(
      `Project enquiry — ${form.interest}${form.company ? ` (${form.company})` : ""}`
    );
    const body = encodeURIComponent(buildMessage(form));
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const fieldClass =
    "w-full rounded-xl border border-white/12 bg-navy-950/60 px-4 py-3 text-sm text-white placeholder:text-ink-400 outline-none transition-colors focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20";

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="glow-orb right-0 top-10 h-[28rem] w-[28rem] bg-brand-600/15"
      />
      <div
        aria-hidden="true"
        className="glow-orb left-0 bottom-0 h-96 w-96 bg-cyan-500/10"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&rsquo;s build something{" "}
              <span className="gradient-text">that works</span>
            </>
          }
          description="Tell us where the manual work lives. We will respond with a clear point of view, an approach and an honest indication of what it will take."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.05fr]">
          {/* contact details */}
          <div className="flex flex-col gap-4">
            <div
              data-reveal
              className="reveal glass-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#25D366]/25 to-[#128C7E]/10 ring-1 ring-white/10">
                  <MessageCircle className="h-5 w-5 text-[#4ade80]" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-ink-400">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {siteConfig.whatsappDisplay}
                  </p>
                </div>
              </div>
              <a
                href={whatsappLink(
                  `Hi ${siteConfig.shortName}, I'd like to talk about an AI automation project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !px-5 !py-2.5"
              >
                Start a chat
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div
              data-reveal
              className="reveal reveal-delay-1 glass-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/25 to-cyan-400/10 ring-1 ring-white/10">
                  <Mail className="h-5 w-5 text-cyan-300" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-ink-400">
                    Email
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {siteConfig.email}
                  </p>
                </div>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn-ghost !px-5 !py-2.5"
              >
                Send an email
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div
              data-reveal
              className="reveal reveal-delay-2 glass-card grid gap-5 p-6 sm:grid-cols-2"
            >
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-ink-400">
                    Based
                  </p>
                  <p className="mt-1 text-sm text-ink-100">{siteConfig.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-ink-400">
                    Hours
                  </p>
                  <p className="mt-1 text-sm text-ink-100">{siteConfig.hours}</p>
                </div>
              </div>
            </div>

            <div
              data-reveal
              className="reveal reveal-delay-3 rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-brand-500/12 to-cyan-400/5 p-6"
            >
              <p className="font-display text-base font-semibold text-white">
                What happens next
              </p>
              <ol className="mt-4 space-y-3 text-sm text-ink-200">
                {[
                  "We review your message and reply with questions.",
                  "We run a free discovery session on your workflow.",
                  "You receive a written scope, quotation and plan.",
                ].map((item, index) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 font-mono text-[10px] text-cyan-300">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* form */}
          <div
            data-reveal
            className="reveal reveal-delay-1 glass-card p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-white">
              Start your enquiry
            </h3>
            <p className="mt-2 text-sm text-ink-300">
              Fill this in and send it straight to our team on WhatsApp, or
              forward it to us by email — whichever you prefer.
            </p>

            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                openWhatsApp();
              }}
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full name"
                  id="name"
                  value={form.name}
                  onChange={(v) => update("name", v)}
                  error={errors.name}
                  placeholder="Jane Cooper"
                />
                <Field
                  label="Work email"
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => update("email", v)}
                  error={errors.email}
                  placeholder="jane@company.com"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Company"
                  id="company"
                  value={form.company}
                  onChange={(v) => update("company", v)}
                  error={errors.company}
                  placeholder="Company name"
                  optional
                />
                <div>
                  <label
                    htmlFor="interest"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-ink-300"
                  >
                    I&rsquo;m interested in
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    value={form.interest}
                    onChange={(e) => update("interest", e.target.value)}
                    className={`${fieldClass} appearance-none`}
                  >
                    {interests.map((item) => (
                      <option key={item} value={item} className="bg-navy-900">
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-ink-300"
                >
                  Project details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="What process would you like to automate? What are you trying to achieve?"
                  className={`${fieldClass} resize-none`}
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button type="submit" className="btn-primary flex-1">
                  <Send className="h-4 w-4" />
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={openEmail}
                  className="btn-ghost flex-1"
                >
                  <Mail className="h-4 w-4" />
                  Send via email
                </button>
              </div>

              <p className="flex items-start gap-2 pt-1 text-xs leading-relaxed text-ink-400">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                Your details stay private. We use them only to respond to this
                enquiry.
              </p>

              {sent ? (
                <p
                  role="status"
                  className="rounded-xl border border-cyan-400/25 bg-cyan-400/[0.08] px-4 py-3 text-sm text-cyan-200"
                >
                  Your message is ready to send. If nothing opened, email us
                  directly at {siteConfig.email}.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  optional = false,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  optional?: boolean;
}) {
  const base =
    "w-full rounded-xl border border-white/12 bg-navy-950/60 px-4 py-3 text-sm text-white placeholder:text-ink-400 outline-none transition-colors focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20";

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-ink-300"
      >
        {label}
        {optional ? (
          <span className="ml-1.5 normal-case text-ink-400">(optional)</span>
        ) : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={`${base} ${error ? "border-red-500/60" : ""}`}
      />
      {error ? <p className="mt-1.5 text-xs text-red-400">{error}</p> : null}
    </div>
  );
}
