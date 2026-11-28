"use client";

import { UPLOAD_LIMITS, ALLOWED_EXTENSIONS } from "@shared/files.ts";
import { Field, describedBy } from "@/components/forms/fields";

/** PARKED with the upload workflow (see src/future/README.md). */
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
