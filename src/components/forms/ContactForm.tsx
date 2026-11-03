"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { z } from "zod";
import { contactConfigured, publicConfig } from "@/lib/config";
import { Field, TextArea, TextInput } from "./fields";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  message: z.string().trim().min(10, "Tell us a little more so we can help.").max(4000, "Keep the message under 4,000 characters."),
  consent: z.literal(true, { message: "Please confirm you have read how we handle your information." }),
});

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

/**
 * Basic contact form delivered by Formspree (no files, no quote details). Uses the
 * JSON endpoint so the page never leaves; `_gotcha` is Formspree's honeypot field.
 */
export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState({ name: "", email: "", message: "", _gotcha: "" });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [startedAt, setStartedAt] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => setStartedAt(Date.now()), []);
  useEffect(() => {
    if (status.kind === "sent" || status.kind === "error") headingRef.current?.focus();
  }, [status.kind]);

  const f = (n: string) => `${id}-${n}`;
  const set = (n: keyof typeof values) => (v: string) => setValues((p) => ({ ...p, [n]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contactConfigured) return;
    const parsed = schema.safeParse({ ...values, consent });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      setStatus({ kind: "error", message: "Some fields need attention. Each one is marked below." });
      return;
    }
    // Filled in under three seconds, or the hidden field touched: do not send.
    if (values._gotcha || Date.now() - startedAt < 3000) {
      setStatus({ kind: "sent" });
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(`https://formspree.io/f/${publicConfig.formspreeFormId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          _subject: `Website contact from ${parsed.data.name}`,
          _gotcha: values._gotcha,
        }),
      });
      if (res.ok) {
        setStatus({ kind: "sent" });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { errors?: { field?: string; message: string }[] };
      const message = data.errors?.map((x) => x.message).join(" ") || "The message could not be sent. Please try again or email us directly.";
      setStatus({ kind: "error", message });
    } catch {
      setStatus({ kind: "error", message: "We could not reach the message service. Check your connection and try again." });
    }
  }

  if (!contactConfigured) {
    return (
      <div className="border border-limestone p-8" role="status">
        <h3 className="font-serif text-2xl">The contact form is not yet connected on this preview.</h3>
        <p className="mt-4 max-w-prose text-body">Once the Formspree form id is set at build time, messages sent here are delivered to Warsaw.</p>
      </div>
    );
  }

  if (status.kind === "sent") {
    return (
      <div className="border border-limestone p-8" role="status" data-testid="contact-success">
        <h3 ref={headingRef} tabIndex={-1} className="font-serif text-2xl">
          Message sent.
        </h3>
        <p className="mt-4 max-w-prose text-body">Thank you. We read every message and reply personally, usually within two working days.</p>
        <p className="mt-6">
          <Link href="/" className="link-rule text-sm">
            Return to the homepage
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8" data-testid="contact-form">
      <h3 ref={headingRef} tabIndex={-1} className="sr-only">
        Contact form
      </h3>
      {status.kind === "error" && (
        <div role="alert" className="border border-[#8C3A2E] p-4 text-sm text-[#8C3A2E]">
          {status.message}
        </div>
      )}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={f("gotcha")}>Leave this empty</label>
        <input id={f("gotcha")} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={values._gotcha} onChange={(e) => set("_gotcha")(e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={f("name")} label="Name" required error={errors.name}>
          <TextInput id={f("name")} name="name" value={values.name} onChange={set("name")} error={errors.name} required autoComplete="name" />
        </Field>
        <Field id={f("email")} label="Email" required error={errors.email}>
          <TextInput id={f("email")} name="email" type="email" value={values.email} onChange={set("email")} error={errors.email} required autoComplete="email" inputMode="email" />
        </Field>
      </div>
      <Field id={f("message")} label="Message" required error={errors.message}>
        <TextArea id={f("message")} name="message" value={values.message} onChange={set("message")} error={errors.message} rows={6} />
      </Field>
      <div className="flex items-start gap-3">
        <input id={f("consent")} name="consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required className="mt-1 h-5 w-5 shrink-0 accent-olive" aria-invalid={!!errors.consent} />
        <label htmlFor={f("consent")} className="text-sm text-body">
          I understand that this message is delivered by Formspree and used only to reply to me, as described in the{" "}
          <Link href="/privacy" className="link-rule">
            privacy notice
          </Link>
          .
        </label>
      </div>
      {errors.consent && (
        <p className="field-error" role="alert">
          {errors.consent}
        </p>
      )}
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status.kind === "sending"} aria-busy={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
