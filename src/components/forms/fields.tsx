"use client";

import type { ReactNode } from "react";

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
        // Not role="alert": the form's summary announces once, and focus moves to the first
        // invalid field, which reads this message through aria-describedby.
        <p id={`${id}-error`} className="field-error">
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
