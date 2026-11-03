"use client";

import type { ReactNode } from "react";
import { UPLOAD_LIMITS, ALLOWED_EXTENSIONS } from "@shared/files.ts";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
};

/** Label, control, hint and error with the ids assistive technology expects. */
export function Field({ id, label, required, error, hint, children }: FieldProps) {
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

export function describedBy(id: string, error?: string, hint?: string) {
  return [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
}

type ControlProps = {
  id: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: "numeric" | "text" | "tel" | "email";
  type?: "text" | "email" | "tel" | "number";
};

export function TextInput({ id, name, value, onChange, error, hint, required, autoComplete, inputMode, type = "text" }: ControlProps) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      autoComplete={autoComplete}
      inputMode={inputMode}
      min={type === "number" ? 1 : undefined}
      className="field-input"
      aria-invalid={!!error}
      aria-describedby={describedBy(id, error, hint)}
    />
  );
}

export function TextArea({ id, name, value, onChange, error, hint, rows = 5 }: Omit<ControlProps, "type"> & { rows?: number }) {
  return (
    <textarea
      id={id}
      name={name}
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="field-input"
      aria-invalid={!!error}
      aria-describedby={describedBy(id, error, hint)}
    />
  );
}

export function Select({ id, name, value, onChange, options, error, hint, required, placeholder = "Choose one" }: Omit<ControlProps, "type"> & { options: readonly string[]; placeholder?: string }) {
  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      className="field-input"
      aria-invalid={!!error}
      aria-describedby={describedBy(id, error, hint)}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

type FileInputProps = {
  id: string;
  files: File[];
  onChange: (files: File[]) => void;
  error?: string;
  label: string;
  hint?: string;
};

function formatBytes(n: number) {
  return n >= 1024 * 1024 ? `${(n / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

/** File picker with a visible list and per-file removal; limits are enforced again on the server. */
export function FileInput({ id, files, onChange, error, label, hint }: FileInputProps) {
  const defaultHint = `${ALLOWED_EXTENSIONS.map((e) => e.slice(1).toUpperCase()).join(", ")}. Up to ${UPLOAD_LIMITS.maxFiles} files, 15 MB each, 25 MB in total.`;
  return (
    <Field id={id} label={label} error={error} hint={hint ?? defaultHint}>
      <input
        id={id}
        name="files"
        type="file"
        multiple
        accept={ALLOWED_EXTENSIONS.join(",")}
        onChange={(e) => {
          const picked = Array.from(e.target.files ?? []);
          const merged = [...files, ...picked.filter((p) => !files.some((f) => f.name === p.name && f.size === p.size))];
          onChange(merged);
          e.target.value = "";
        }}
        className="block w-full text-sm text-body file:mr-4 file:border file:border-charcoal file:bg-ivory file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-charcoal hover:file:bg-charcoal hover:file:text-ivory"
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, "hint")}
      />
      {files.length > 0 && (
        <ul className="mt-3 divide-y divide-limestone border-y border-limestone text-sm" aria-label="Selected files">
          {files.map((f) => (
            <li key={`${f.name}-${f.size}`} className="flex items-center justify-between gap-4 py-2">
              <span className="min-w-0 truncate text-body">
                {f.name} <span className="text-mute">({formatBytes(f.size)})</span>
              </span>
              <button type="button" className="link-rule shrink-0 text-xs" onClick={() => onChange(files.filter((x) => x !== f))} aria-label={`Remove ${f.name}`}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </Field>
  );
}
