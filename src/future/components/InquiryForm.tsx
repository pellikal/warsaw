"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  CONTACT_ROLES,
  HISTORIC_STATUSES,
  INQUIRY_TYPE_LABELS,
  LANDMARK_DESIGNATIONS,
  MANUFACTURERS,
  PROJECT_STAGES,
  PROJECT_TYPES,
  PROPERTY_TYPES,
  TIMEFRAMES,
  WINDOW_CONDITIONS,
  fieldErrors,
  inquirySchema,
  type InquiryType,
} from "@shared/schemas.ts";
import { inquiryConfigured, futureConfig } from "@/future/lib/config";
import { InquiryError, preflightFiles, retryMissingUploads, submitInquiry, type Progress, type SubmitResult } from "@/future/lib/inquiry-client";
import { Field, Select, TextArea, TextInput } from "@/components/forms/fields";
import { FileInput } from "./FileInput";
import { Turnstile } from "./Turnstile";

type Values = Record<string, string>;

type Status =
  | { kind: "idle" }
  | { kind: "submitting"; progress: Progress }
  | { kind: "success"; result: SubmitResult }
  | { kind: "error"; message: string };

const ROLE_LABELS: Record<(typeof CONTACT_ROLES)[number], string> = {
  developer: "Developer or owner's representative",
  architect: "Architect or designer",
  contractor: "General contractor or builder",
  owner: "Property owner",
  consultant: "Preservation consultant",
  other: "Other",
};

/** Every text/select field the three workflows use; untouched ones are sent as "" so messages are friendly. */
const STRING_FIELDS = [
  "name", "company", "email", "phone", "role", "projectAddress", "projectType", "windowQuantity", "projectStage", "timeframe",
  "preferredManufacturer", "landmarkDesignation", "architectContact", "existingCondition", "propertyType", "historicStatus", "notes",
] as const;

const SUBMIT_LABEL: Record<InquiryType, string> = {
  modern_windows: "Submit window schedule",
  historic_replica: "Send replication inquiry",
  restoration: "Request a restoration assessment",
};

const FILE_LABEL: Record<InquiryType, { label: string; hint: string }> = {
  modern_windows: { label: "Window schedule and drawings", hint: "Schedules as PDF, Excel or CSV; elevations and plans as PDF, DWG or DXF. Up to 5 files, 15 MB each, 25 MB in total." },
  historic_replica: { label: "Drawings and photographs", hint: "Photographs of the existing windows and any drawings. PDF, DWG, DXF, PNG or JPG. Up to 5 files, 15 MB each, 25 MB in total." },
  restoration: { label: "Photographs", hint: "Two or three photographs of a typical window, inside and out, plus any problem areas. PNG, JPG or PDF. Up to 5 files, 15 MB each, 25 MB in total." },
};

/**
 * One component, three workflows. Validation runs in the browser with the same zod
 * schema the Edge Function enforces; the server remains authoritative.
 */
export function InquiryForm({ type }: { type: InquiryType }) {
  const id = useId();
  const [values, setValues] = useState<Values>({ role: "", preferredManufacturer: "No preference yet" });
  const [files, setFiles] = useState<File[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [idempotencyKey, setIdempotencyKey] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const filesRef = useRef<File[]>([]);
  filesRef.current = files;

  useEffect(() => {
    setStartedAt(Date.now());
    setIdempotencyKey(crypto.randomUUID());
  }, []);

  useEffect(() => {
    if (status.kind === "success" || status.kind === "error") headingRef.current?.focus();
  }, [status.kind]);

  const set = useCallback((name: string) => (v: string) => setValues((prev) => ({ ...prev, [name]: v })), []);
  const err = (name: string) => errors[name];
  const f = (name: string) => `${id}-${name}`;

  const payload = useMemo(
    () => ({
      type,
      ...Object.fromEntries(STRING_FIELDS.map((k) => [k, values[k] ?? ""])),
      consent,
      website: values.website ?? "",
      startedAt,
      idempotencyKey,
      turnstileToken: turnstileToken ?? "",
      sourceUrl: typeof window !== "undefined" ? window.location.href.split("#")[0] : undefined,
    }),
    [type, values, consent, startedAt, idempotencyKey, turnstileToken],
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!inquiryConfigured) return;
    const manifest = files.map((x) => ({ name: x.name, size: x.size }));
    const parsed = inquirySchema.safeParse({ ...payload, files: manifest });
    const nextErrors = parsed.success ? {} : fieldErrors(parsed.error);
    const fileProblem = await preflightFiles(files);
    if (fileProblem) nextErrors.files = fileProblem;
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({ kind: "error", message: "Some fields need attention. Each one is marked below." });
      return;
    }
    setErrors({});
    setStatus({ kind: "submitting", progress: { phase: "creating" } });
    try {
      const result = await submitInquiry({ payload: parsed.data as typeof parsed.data & { files?: never }, files, onProgress: (progress) => setStatus({ kind: "submitting", progress }) });
      setStatus({ kind: "success", result });
    } catch (ex) {
      const message = ex instanceof InquiryError ? ex.message : "Something went wrong and your inquiry was not saved. Please try again.";
      if (ex instanceof InquiryError && Object.keys(ex.fieldErrors).length) setErrors(ex.fieldErrors);
      setStatus({ kind: "error", message });
      // A token is single-use: ask Turnstile for a new one before the next attempt.
      setTurnstileToken(null);
      setTurnstileReset((n) => n + 1);
      // A new idempotency key only when the server definitively rejected (4xx other than 429/408).
      if (ex instanceof InquiryError && ex.status >= 400 && ex.status < 500 && ex.status !== 429 && ex.status !== 408) setIdempotencyKey(crypto.randomUUID());
    }
  }

  async function onRetryUploads() {
    if (status.kind !== "success" || !status.result.inquiryId || !status.result.finalizeToken) return;
    const { inquiryId, finalizeToken } = status.result;
    const missing = new Set(status.result.files.filter((x) => x.status === "missing").map((x) => x.name));
    const toUpload = filesRef.current.filter((x) => missing.has(x.name));
    setStatus({ kind: "submitting", progress: { phase: "uploading", file: "", index: 0, total: toUpload.length } });
    try {
      const result = await retryMissingUploads(inquiryId, finalizeToken, toUpload, (progress) => setStatus({ kind: "submitting", progress }));
      setStatus({ kind: "success", result });
    } catch (ex) {
      setStatus({ kind: "success", result: status.result });
      setErrors({ files: ex instanceof InquiryError ? ex.message : "The retry did not complete. Reply to the confirmation email with the files." });
    }
  }

  if (!inquiryConfigured) {
    return (
      <div className="border border-limestone p-8" role="status">
        <h3 className="font-serif text-2xl">Inquiry submissions are not yet connected on this preview.</h3>
        <p className="mt-4 max-w-prose text-body">
          This build was produced without the inquiry service configured, so the form is shown for review only. Once the
          Supabase and Turnstile keys are set at build time, submissions are saved and acknowledged here.
        </p>
      </div>
    );
  }

  if (status.kind === "success") {
    const r = status.result;
    const missing = r.files.filter((x) => x.status === "missing");
    return (
      <div className="border border-limestone p-8" role="status" data-testid="inquiry-success">
        <h3 ref={headingRef} tabIndex={-1} className="font-serif text-2xl">
          Received. Reference {r.reference}.
        </h3>
        <p className="mt-4 max-w-prose text-body">
          Thank you. Your {INQUIRY_TYPE_LABELS[type].toLowerCase()} inquiry is saved and a confirmation is on its way to your email.
          We review every inquiry personally and will come back with questions or next steps.
        </p>
        {r.files.length > 0 && (
          <ul className="mt-6 divide-y divide-limestone border-y border-limestone text-sm" aria-label="Files">
            {r.files.map((x) => (
              <li key={x.name} className="flex items-center justify-between gap-4 py-2">
                <span className="min-w-0 truncate text-body">{x.name}</span>
                <span className={x.status === "uploaded" ? "text-mute" : "text-[#8C3A2E]"}>{x.status === "uploaded" ? "Received" : "Not received"}</span>
              </li>
            ))}
          </ul>
        )}
        {missing.length > 0 && (
          <div className="mt-6">
            <p className="max-w-prose text-sm text-body">
              {missing.length === 1 ? "One file" : `${missing.length} files`} did not finish uploading. Your inquiry is saved either way; you can try the
              upload again now, or reply to the confirmation email with the file{missing.length === 1 ? "" : "s"} or a file-transfer link.
            </p>
            {err("files") && (
              <p className="field-error" role="alert">
                {err("files")}
              </p>
            )}
            {r.finalizeToken && (
              <button type="button" className="btn-secondary mt-4" onClick={onRetryUploads}>
                Try the upload again
              </button>
            )}
          </div>
        )}
        <p className="mt-6">
          <Link href="/" className="link-rule text-sm">
            Return to the homepage
          </Link>
        </p>
      </div>
    );
  }

  const submitting = status.kind === "submitting";
  const progressText =
    status.kind === "submitting"
      ? status.progress.phase === "creating"
        ? "Saving your inquiry…"
        : status.progress.phase === "uploading"
          ? `Uploading ${status.progress.index} of ${status.progress.total}: ${status.progress.file}`
          : "Confirming your files…"
      : "";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10" aria-describedby={`${id}-intro`} data-testid={`inquiry-form-${type}`}>
      <h3 ref={headingRef} tabIndex={-1} className="sr-only">
        {INQUIRY_TYPE_LABELS[type]} inquiry form
      </h3>
      {status.kind === "error" && (
        <div role="alert" className="border border-[#8C3A2E] p-4 text-sm text-[#8C3A2E]">
          {status.message}
        </div>
      )}
      <p id={`${id}-intro`} className="text-sm text-mute">
        Fields marked required are needed to respond. Everything else helps us respond precisely.
      </p>

      {/* Honeypot: not visible, not announced, must stay empty. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={f("website")}>Website</label>
        <input id={f("website")} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website ?? ""} onChange={(e) => set("website")(e.target.value)} />
      </div>

      <fieldset className="space-y-6">
        <legend className="font-serif text-2xl">Contact</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={f("name")} label="Name" required error={err("name")}>
            <TextInput id={f("name")} name="name" value={values.name ?? ""} onChange={set("name")} error={err("name")} required autoComplete="name" />
          </Field>
          <Field id={f("company")} label={type === "modern_windows" ? "Company or practice" : "Company or practice, if any"} required={type === "modern_windows"} error={err("company")}>
            <TextInput id={f("company")} name="company" value={values.company ?? ""} onChange={set("company")} error={err("company")} required={type === "modern_windows"} autoComplete="organization" />
          </Field>
          <Field id={f("email")} label="Email" required error={err("email")}>
            <TextInput id={f("email")} name="email" type="email" value={values.email ?? ""} onChange={set("email")} error={err("email")} required autoComplete="email" inputMode="email" />
          </Field>
          <Field id={f("phone")} label="Phone" required error={err("phone")}>
            <TextInput id={f("phone")} name="phone" type="tel" value={values.phone ?? ""} onChange={set("phone")} error={err("phone")} required autoComplete="tel" inputMode="tel" />
          </Field>
          <Field id={f("role")} label="Your role" error={err("role")}>
            <select id={f("role")} name="role" value={values.role ?? ""} onChange={(e) => set("role")(e.target.value)} className="field-input" aria-invalid={!!err("role")}>
              <option value="">Choose one</option>
              {CONTACT_ROLES.map((r) => (
                <option key={r} value={r}>
                  {ROLE_LABELS[r]}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-serif text-2xl">{type === "restoration" ? "Property" : type === "historic_replica" ? "Building" : "Project"}</legend>
        <Field
          id={f("projectAddress")}
          label={type === "restoration" ? "Property address" : type === "historic_replica" ? "Building address" : "Project address"}
          required
          error={err("projectAddress")}
          hint="Street address, or the neighbourhood if the site is not yet public."
        >
          <TextInput id={f("projectAddress")} name="projectAddress" value={values.projectAddress ?? ""} onChange={set("projectAddress")} error={err("projectAddress")} hint="hint" required autoComplete="street-address" />
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          {type === "modern_windows" && (
            <>
              <Field id={f("projectType")} label="Project type" required error={err("projectType")}>
                <Select id={f("projectType")} name="projectType" value={values.projectType ?? ""} onChange={set("projectType")} options={PROJECT_TYPES} error={err("projectType")} required />
              </Field>
              <Field id={f("windowQuantity")} label="Estimated number of windows" required error={err("windowQuantity")}>
                <TextInput id={f("windowQuantity")} name="windowQuantity" type="number" inputMode="numeric" value={values.windowQuantity ?? ""} onChange={set("windowQuantity")} error={err("windowQuantity")} required />
              </Field>
              <Field id={f("projectStage")} label="Project stage" required error={err("projectStage")}>
                <Select id={f("projectStage")} name="projectStage" value={values.projectStage ?? ""} onChange={set("projectStage")} options={PROJECT_STAGES} error={err("projectStage")} required />
              </Field>
              <Field id={f("timeframe")} label="Target installation timeframe" required error={err("timeframe")}>
                <Select id={f("timeframe")} name="timeframe" value={values.timeframe ?? ""} onChange={set("timeframe")} options={TIMEFRAMES} error={err("timeframe")} required />
              </Field>
              <Field id={f("preferredManufacturer")} label="Preferred manufacturer, if known" error={err("preferredManufacturer")}>
                <Select id={f("preferredManufacturer")} name="preferredManufacturer" value={values.preferredManufacturer ?? ""} onChange={set("preferredManufacturer")} options={MANUFACTURERS} error={err("preferredManufacturer")} />
              </Field>
            </>
          )}

          {type === "historic_replica" && (
            <>
              <Field id={f("landmarkDesignation")} label="Landmark designation" required error={err("landmarkDesignation")} hint="Choose Unknown if you are not sure; we can look it up.">
                <Select id={f("landmarkDesignation")} name="landmarkDesignation" value={values.landmarkDesignation ?? ""} onChange={set("landmarkDesignation")} options={LANDMARK_DESIGNATIONS} error={err("landmarkDesignation")} hint="hint" required />
              </Field>
              <Field id={f("windowQuantity")} label="Approximate number of windows" required error={err("windowQuantity")}>
                <TextInput id={f("windowQuantity")} name="windowQuantity" type="number" inputMode="numeric" value={values.windowQuantity ?? ""} onChange={set("windowQuantity")} error={err("windowQuantity")} required />
              </Field>
              <Field id={f("existingCondition")} label="Condition of the existing windows" required error={err("existingCondition")}>
                <Select id={f("existingCondition")} name="existingCondition" value={values.existingCondition ?? ""} onChange={set("existingCondition")} options={WINDOW_CONDITIONS} error={err("existingCondition")} required />
              </Field>
              <Field id={f("architectContact")} label="Architect or preservation consultant" error={err("architectContact")} hint="Name and practice, if one is already involved.">
                <TextInput id={f("architectContact")} name="architectContact" value={values.architectContact ?? ""} onChange={set("architectContact")} error={err("architectContact")} hint="hint" />
              </Field>
            </>
          )}

          {type === "restoration" && (
            <>
              <Field id={f("propertyType")} label="Property type" required error={err("propertyType")}>
                <Select id={f("propertyType")} name="propertyType" value={values.propertyType ?? ""} onChange={set("propertyType")} options={PROPERTY_TYPES} error={err("propertyType")} required />
              </Field>
              <Field id={f("windowQuantity")} label="Number of windows" required error={err("windowQuantity")}>
                <TextInput id={f("windowQuantity")} name="windowQuantity" type="number" inputMode="numeric" value={values.windowQuantity ?? ""} onChange={set("windowQuantity")} error={err("windowQuantity")} required />
              </Field>
              <Field id={f("existingCondition")} label="Condition of the windows" required error={err("existingCondition")}>
                <Select id={f("existingCondition")} name="existingCondition" value={values.existingCondition ?? ""} onChange={set("existingCondition")} options={WINDOW_CONDITIONS} error={err("existingCondition")} required />
              </Field>
              <Field id={f("historicStatus")} label="Historic status" required error={err("historicStatus")} hint="Choose Unknown if you are not sure.">
                <Select id={f("historicStatus")} name="historicStatus" value={values.historicStatus ?? ""} onChange={set("historicStatus")} options={HISTORIC_STATUSES} error={err("historicStatus")} hint="hint" required />
              </Field>
            </>
          )}
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-serif text-2xl">{FILE_LABEL[type].label}</legend>
        <FileInput id={f("files")} label="Attach files" files={files} onChange={setFiles} error={err("files")} hint={FILE_LABEL[type].hint} />
        <Field id={f("notes")} label="Additional notes" error={err("notes")} hint={type === "modern_windows" ? "Operating styles, glazing, acoustic or energy targets, access constraints, anything we should know." : "Anything else about the building, the windows or your timing."}>
          <TextArea id={f("notes")} name="notes" value={values.notes ?? ""} onChange={set("notes")} error={err("notes")} hint="hint" />
        </Field>
      </fieldset>

      <div className="space-y-6">
        <div className="flex items-start gap-3">
          <input id={f("consent")} name="consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required className="mt-1 h-5 w-5 shrink-0 accent-olive" aria-invalid={!!err("consent")} aria-describedby={err("consent") ? `${f("consent")}-error` : undefined} />
          <label htmlFor={f("consent")} className="text-sm text-body">
            I understand that Warsaw Windows &amp; Preservation will use these details and files only to respond to this inquiry, as described in the{" "}
            <Link href="/privacy" className="link-rule">
              privacy notice
            </Link>
            .
          </label>
        </div>
        {err("consent") && (
          <p id={`${f("consent")}-error`} className="field-error" role="alert">
            {err("consent")}
          </p>
        )}

        <Turnstile onToken={setTurnstileToken} resetKey={turnstileReset} />
        {err("turnstileToken") && (
          <p className="field-error" role="alert">
            {err("turnstileToken")}
          </p>
        )}

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="btn-primary w-full sm:w-auto" disabled={submitting} aria-busy={submitting}>
            {submitting ? "Sending…" : SUBMIT_LABEL[type]}
          </button>
          {submitting && (
            <p className="text-sm text-mute" role="status" aria-live="polite">
              {progressText}
            </p>
          )}
        </div>
        <p className="text-xs text-mute">
          Protected by Cloudflare Turnstile. Files are stored privately at {futureConfig.supabaseUrl ? "our inquiry service" : "the inquiry service"} and used only for this inquiry.
        </p>
      </div>
    </form>
  );
}
