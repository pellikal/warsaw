"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { formConfig } from "@/lib/config";
import { trackLead } from "@/lib/analytics";
import {
  INQUIRY_SERVICES,
  formspreeErrorMessage,
  formspreePayload,
  isConfirmedFormspreeSuccess,
  isServiceSlug,
  serviceLabel,
  validateInquiry,
  type InquiryServiceSlug,
  type InquiryValues,
} from "@/lib/general-inquiry";
import { business } from "@/content/site";
import { Field, TextArea, TextInput, describedBy } from "./fields";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; service: InquiryServiceSlug }
  | { kind: "invalid" }
  | { kind: "error"; message: string };

const EMPTY: Required<InquiryValues> = { name: "", email: "", phone: "", service: "", company: "", location: "", message: "" };

/**
 * The one inquiry form used across the site (brief §9). Delivered by Formspree's JSON
 * endpoint; the page never navigates away. Success is shown only when Formspree answers
 * 2xx with `{ ok: true }`. `_gotcha` is Formspree's honeypot: it is sent along and
 * Formspree discards submissions where it is filled.
 *
 * Service preselection: links to /contact/?service=<slug> choose the matching option
 * (see inquiryHref in src/lib/inquiry-services.ts). `initialService` does the same for
 * forms embedded on a service page.
 *
 * Before the page's scripts load (slow connection, scripts blocked), the <form> still has
 * method="post" and the Formspree action, so a submission goes to Formspree as an ordinary
 * POST instead of being lost or put into the URL.
 */
const SEND_TIMEOUT_MS = 20_000;
export function GeneralInquiryForm({ initialService }: { initialService?: InquiryServiceSlug }) {
  const id = useId();
  const [values, setValues] = useState<Required<InquiryValues>>({ ...EMPTY, service: initialService ?? "" });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Preselect from ?service= after hydration (static export: no server-side query access).
  useEffect(() => {
    if (initialService) return;
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("service");
      if (isServiceSlug(fromUrl)) setValues((v) => (v.service ? v : { ...v, service: fromUrl }));
    } catch {
      /* ignore malformed URLs */
    }
  }, [initialService]);

  useEffect(() => {
    if (status.kind === "sent") successRef.current?.focus();
    if (status.kind === "error" || status.kind === "invalid") statusRef.current?.focus();
  }, [status]);

  const f = (n: string) => `${id}-${n}`;
  const set = (n: keyof InquiryValues) => (v: string) => {
    setValues((p) => ({ ...p, [n]: v }));
    if (errors[n]) setErrors((e) => ({ ...e, [n]: "" }));
  };

  function reset() {
    setValues({ ...EMPTY, service: initialService ?? "" });
    setHoneypot("");
    setErrors({});
    setStatus({ kind: "idle" });
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("input[name=name]")?.focus());
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formConfig.configured || status.kind === "sending") return;

    const result = validateInquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus({ kind: "invalid" });
      // Move focus to the first invalid field after the alert renders.
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        first?.focus();
      });
      return;
    }

    setErrors({});
    setStatus({ kind: "sending" });
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
    try {
      const res = await fetch(formConfig.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formspreePayload(result.data, honeypot, window.location.pathname)),
        signal: controller.signal,
      });
      const body: unknown = await res.json().catch(() => null);
      if (isConfirmedFormspreeSuccess(res.status, body)) {
        const service = result.data.service as InquiryServiceSlug;
        trackLead(`${Date.now()}-${Math.random().toString(36).slice(2)}`, service);
        setStatus({ kind: "sent", service });
        return;
      }
      setStatus({ kind: "error", message: formspreeErrorMessage(body) });
    } catch {
      setStatus({
        kind: "error",
        message: controller.signal.aborted
          ? "The inquiry service took too long to answer, so we cannot confirm your inquiry was sent. Please try again, or call us."
          : "We could not reach the inquiry service. Check your connection and try again, or call us.",
      });
    } finally {
      window.clearTimeout(timer);
    }
  }

  if (!formConfig.configured) {
    return (
      <div className="border border-limestone-deep p-6 sm:p-8" role="status" data-testid="inquiry-unconfigured">
        <h3 className="font-serif text-2xl">The inquiry form is not connected on this preview.</h3>
        <p className="mt-4 max-w-prose font-sans text-body">
          Online inquiries will be delivered once the form service is set up. In the meantime, please call{" "}
          <a href={business.phone.href} className="link-rule whitespace-nowrap">
            {business.phone.display}
          </a>
          {business.hours ? `, ${business.hours}` : ""}.
        </p>
      </div>
    );
  }

  if (status.kind === "sent") {
    return (
      <div className="border border-limestone-deep p-6 sm:p-8" role="status" data-testid="inquiry-success">
        <h3 ref={successRef} tabIndex={-1} className="font-serif text-2xl">
          Thank you. Your inquiry has been sent.
        </h3>
        <p className="mt-4 max-w-prose font-sans text-body">
          We received your inquiry ({serviceLabel(status.service)}) and will be in touch. If it is urgent, call{" "}
          <a href={business.phone.href} className="link-rule whitespace-nowrap">
            {business.phone.display}
          </a>
          .
        </p>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="button" onClick={reset} className="link-rule text-sm" data-testid="inquiry-another">
            Send another inquiry
          </button>
          <Link href="/" className="link-rule text-sm">
            Return to the homepage
          </Link>
        </p>
      </div>
    );
  }

  const sending = status.kind === "sending";
  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      method="post"
      action={formConfig.endpoint}
      noValidate
      className="space-y-7"
      data-testid="inquiry-form"
      aria-label="Inquiry form"
      aria-describedby={f("intro")}
    >
      <p id={f("intro")} className="font-sans text-sm text-mute">
        Fields marked “required” must be filled in.
      </p>

      <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
        {status.kind === "invalid" && (
          <div role="alert" className="border border-error p-4 font-sans text-sm text-error" data-testid="inquiry-invalid">
            {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`} Each is marked below.
          </div>
        )}
        {status.kind === "error" && (
          <div role="alert" className="border border-error p-4 font-sans text-sm text-error" data-testid="inquiry-error">
            <p>{status.message}</p>
            <p className="mt-2 text-charcoal">
              You can also call{" "}
              <a href={business.phone.href} className="link-rule whitespace-nowrap">
                {business.phone.display}
              </a>
              .
            </p>
          </div>
        )}
      </div>

      {/* Formspree honeypot: hidden from people and assistive technology; bots fill it. */}
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={f("gotcha")}>Leave this field empty</label>
        <input id={f("gotcha")} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={f("name")} label="Full name" required error={errors.name}>
          <TextInput id={f("name")} name="name" value={values.name} onChange={set("name")} error={errors.name} required autoComplete="name" />
        </Field>
        <Field id={f("email")} label="Email address" required error={errors.email}>
          <TextInput id={f("email")} name="email" type="email" value={values.email} onChange={set("email")} error={errors.email} required autoComplete="email" inputMode="email" />
        </Field>
        <Field id={f("phone")} label="Phone number" required error={errors.phone}>
          <TextInput id={f("phone")} name="phone" type="tel" value={values.phone} onChange={set("phone")} error={errors.phone} required autoComplete="tel" inputMode="tel" />
        </Field>
        <Field id={f("service")} label="Requested service" required error={errors.service}>
          <select
            id={f("service")}
            name="service"
            value={values.service}
            onChange={(e) => set("service")(e.target.value)}
            required
            className="field-input"
            aria-invalid={!!errors.service}
            aria-describedby={describedBy(f("service"), errors.service)}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {INQUIRY_SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id={f("company")} label="Company name" error={errors.company}>
          <TextInput id={f("company")} name="company" value={values.company} onChange={set("company")} error={errors.company} autoComplete="organization" />
        </Field>
        <Field id={f("location")} label="Project location" hint="Borough, town or neighborhood is enough." error={errors.location}>
          <TextInput id={f("location")} name="location" value={values.location} onChange={set("location")} error={errors.location} hint="Borough, town or neighborhood is enough." autoComplete="off" />
        </Field>
      </div>

      <Field id={f("message")} label="Project description" hint="Building type, number of windows, timing — whatever you know so far." error={errors.message}>
        <TextArea id={f("message")} name="message" value={values.message} onChange={set("message")} error={errors.message} hint="Building type, number of windows, timing — whatever you know so far." rows={6} />
      </Field>

      <p className="font-sans text-sm text-body">
        We use these details to respond to your inquiry and discuss your project. See our{" "}
        <Link href="/privacy/" className="link-rule">
          privacy policy
        </Link>
        .
      </p>

      {/* aria-disabled rather than disabled, so keyboard focus stays on the button while sending. */}
      <button type="submit" className="btn-primary w-full aria-disabled:cursor-wait aria-disabled:opacity-80 sm:w-auto" aria-disabled={sending} aria-busy={sending} data-testid="inquiry-submit">
        {sending ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}
