"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { submitInquiry, type InquiryState } from "@/app/actions/inquiry";
import { manufacturers, projectStages, projectTypes, timeframes, upload } from "@/lib/inquiry";

const initial: InquiryState = { status: "idle" };

/**
 * Developer / contractor project inquiry with window-schedule upload.
 * Progressive enhancement: the form posts to a server action and works without
 * JavaScript; with it, errors render inline and the page does not reload.
 */
export function InquiryForm() {
  const [state, formAction, pending] = useActionState(submitInquiry, initial);
  const [startedAt, setStartedAt] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const id = useId();

  useEffect(() => {
    setStartedAt(String(Date.now()));
  }, []);

  useEffect(() => {
    if (state.status !== "idle") headingRef.current?.focus();
  }, [state]);

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};
  const err = (name: keyof typeof errors) => errors[name];
  const describedBy = (name: keyof typeof errors, hint?: boolean) =>
    [err(name) ? `${id}-${name}-error` : null, hint ? `${id}-${name}-hint` : null].filter(Boolean).join(" ") || undefined;

  if (state.status === "success") {
    return (
      <div className="border border-rule p-8" role="status">
        <h3 ref={headingRef} tabIndex={-1} className="font-serif text-2xl">
          Received. Reference {state.reference}.
        </h3>
        <p className="mt-4 max-w-prose text-body">
          Thank you. We review every schedule personally and will come back with questions or a quotation. If
          the project is time-critical, mention the reference number when you call.
        </p>
        <p className="mt-6">
          <Link href="/" className="link-rule text-sm">
            Return to the homepage
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-10" aria-describedby={`${id}-intro`}>
      <h3 ref={headingRef} tabIndex={-1} className="sr-only">
        Project inquiry form
      </h3>
      {state.status === "error" && (
        <div role="alert" className="border border-[#9B2C2C] p-4 text-sm text-[#9B2C2C]">
          Some fields need attention. Each one is marked below.
        </div>
      )}
      <p id={`${id}-intro`} className="text-sm text-mute">
        Fields marked required are needed to price a project. Everything else helps us respond precisely.
      </p>

      {/* Honeypot and timing: not visible, not announced. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <fieldset className="space-y-6">
        <legend className="font-serif text-2xl">Contact</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={`${id}-name`} label="Name" required error={err("name")}>
            <input id={`${id}-name`} name="name" type="text" autoComplete="name" required defaultValue={values.name} className="field-input" aria-invalid={!!err("name")} aria-describedby={describedBy("name")} />
          </Field>
          <Field id={`${id}-company`} label="Company or practice" required error={err("company")}>
            <input id={`${id}-company`} name="company" type="text" autoComplete="organization" required defaultValue={values.company} className="field-input" aria-invalid={!!err("company")} aria-describedby={describedBy("company")} />
          </Field>
          <Field id={`${id}-email`} label="Email" required error={err("email")}>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" required defaultValue={values.email} className="field-input" aria-invalid={!!err("email")} aria-describedby={describedBy("email")} />
          </Field>
          <Field id={`${id}-phone`} label="Phone" required error={err("phone")}>
            <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" required defaultValue={values.phone} className="field-input" aria-invalid={!!err("phone")} aria-describedby={describedBy("phone")} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-serif text-2xl">Project</legend>
        <Field id={`${id}-projectAddress`} label="Project address" required error={err("projectAddress")} hint="Street address, or the neighbourhood if the site is not yet public.">
          <input id={`${id}-projectAddress`} name="projectAddress" type="text" required defaultValue={values.projectAddress} className="field-input" aria-invalid={!!err("projectAddress")} aria-describedby={describedBy("projectAddress", true)} />
        </Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={`${id}-projectType`} label="Project type" required error={err("projectType")}>
            <Select id={`${id}-projectType`} name="projectType" options={projectTypes} value={values.projectType} invalid={!!err("projectType")} describedBy={describedBy("projectType")} />
          </Field>
          <Field id={`${id}-windowQuantity`} label="Estimated number of windows" required error={err("windowQuantity")}>
            <input id={`${id}-windowQuantity`} name="windowQuantity" type="number" inputMode="numeric" min={1} required defaultValue={values.windowQuantity} className="field-input" aria-invalid={!!err("windowQuantity")} aria-describedby={describedBy("windowQuantity")} />
          </Field>
          <Field id={`${id}-projectStage`} label="Project stage" required error={err("projectStage")}>
            <Select id={`${id}-projectStage`} name="projectStage" options={projectStages} value={values.projectStage} invalid={!!err("projectStage")} describedBy={describedBy("projectStage")} />
          </Field>
          <Field id={`${id}-timeframe`} label="Target installation timeframe" required error={err("timeframe")}>
            <Select id={`${id}-timeframe`} name="timeframe" options={timeframes} value={values.timeframe} invalid={!!err("timeframe")} describedBy={describedBy("timeframe")} />
          </Field>
          <Field id={`${id}-manufacturer`} label="Preferred manufacturer, if known" error={err("manufacturer")}>
            <Select id={`${id}-manufacturer`} name="manufacturer" options={manufacturers} value={values.manufacturer ?? manufacturers[0]} invalid={!!err("manufacturer")} describedBy={describedBy("manufacturer")} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-serif text-2xl">Window schedule and drawings</legend>
        <Field
          id={`${id}-files`}
          label="Attach files"
          error={err("files")}
          hint={`PDF, DWG, DXF, Excel, CSV, PNG or JPG. Up to ${upload.maxFiles} files, 15 MB each, 25 MB in total.`}
        >
          <input
            id={`${id}-files`}
            name="files"
            type="file"
            multiple
            accept={upload.extensions.join(",")}
            className="block w-full text-sm text-body file:mr-4 file:border file:border-ink file:bg-paper file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-ink hover:file:bg-ink hover:file:text-paper"
            aria-invalid={!!err("files")}
            aria-describedby={describedBy("files", true)}
          />
        </Field>
        <Field id={`${id}-notes`} label="Additional notes" error={err("notes")} hint="Operating styles, glazing, acoustic or energy targets, access constraints, anything we should know.">
          <textarea id={`${id}-notes`} name="notes" rows={5} defaultValue={values.notes} className="field-input" aria-invalid={!!err("notes")} aria-describedby={describedBy("notes", true)} />
        </Field>
      </fieldset>

      <div className="space-y-6">
        <div className="flex items-start gap-3">
          <input id={`${id}-consent`} name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-ink" aria-invalid={!!err("consent")} aria-describedby={describedBy("consent")} />
          <label htmlFor={`${id}-consent`} className="text-sm text-body">
            I understand that Warsaw Windows &amp; Preservation will use these details and files only to respond to
            this inquiry, as described in the{" "}
            <Link href="/privacy" className="link-rule">
              privacy notice
            </Link>
            .
          </label>
        </div>
        {err("consent") && (
          <p id={`${id}-consent-error`} className="field-error">
            {err("consent")}
          </p>
        )}
        <button type="submit" className="btn-primary w-full sm:w-auto" disabled={pending} aria-busy={pending}>
          {pending ? "Sending…" : "Submit window schedule"}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  // Field ids are `${formId}-${name}`; hints and errors are `${id}-hint` and `${id}-error`.
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required ? (
          <span className="ml-1 font-normal text-mute" aria-hidden="true">
            (required)
          </span>
        ) : null}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  name,
  options,
  value,
  invalid,
  describedBy,
}: {
  id: string;
  name: string;
  options: readonly string[];
  value?: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <select id={id} name={name} defaultValue={value ?? ""} required className="field-input" aria-invalid={invalid} aria-describedby={describedBy}>
      <option value="" disabled>
        Choose one
      </option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
