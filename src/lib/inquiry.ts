import { z } from "zod";

/**
 * Developer / contractor project inquiry. Field list follows the client brief
 * (Phase 5). Validation runs on the server; the client only mirrors the rules
 * for immediate feedback.
 */

export const projectTypes = [
  "New multifamily building",
  "Multifamily renovation",
  "Commercial or mixed use",
  "Single-family or townhouse",
  "Landmark or historic building",
  "Other",
] as const;

export const projectStages = [
  "Concept or feasibility",
  "Schematic design",
  "Design development",
  "Construction documents",
  "Bidding or procurement",
  "Under construction",
] as const;

export const timeframes = [
  "Within 3 months",
  "3 to 6 months",
  "6 to 12 months",
  "More than 12 months",
  "Not yet known",
] as const;

export const manufacturers = ["No preference yet", "Oknoplast", "Aurora", "Cypress", "Undecided between options"] as const;

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  company: z.string().trim().min(1, "Enter your company or practice.").max(160),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone number we can reach you on.")
    .max(40)
    .regex(/^[+()\d\s.-]+$/, "Use digits, spaces, parentheses or dashes."),
  projectAddress: z.string().trim().min(5, "Enter the project address or neighbourhood.").max(240),
  projectType: z.enum(projectTypes, { message: "Choose a project type." }),
  windowQuantity: z
    .string()
    .trim()
    .regex(/^\d{1,6}$/, "Enter an approximate number of windows.")
    .transform(Number)
    .refine((n) => n >= 1, "Enter at least one window."),
  projectStage: z.enum(projectStages, { message: "Choose the current project stage." }),
  timeframe: z.enum(timeframes, { message: "Choose a target installation timeframe." }),
  manufacturer: z.enum(manufacturers).default("No preference yet"),
  notes: z.string().trim().max(4000, "Keep notes under 4,000 characters.").optional().default(""),
  consent: z.literal("on", { message: "Please confirm you have read how we handle your information." }),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type InquiryData = z.output<typeof inquirySchema>;
export type InquiryFieldErrors = Partial<Record<keyof InquiryInput | "files" | "form", string>>;

/** Upload rules for window schedules and drawings. */
export const upload = {
  maxFiles: 5,
  maxBytesPerFile: 15 * 1024 * 1024,
  maxBytesTotal: 25 * 1024 * 1024,
  // Extension and MIME must both be acceptable. DWG/DXF often arrive as octet-stream.
  extensions: [".pdf", ".dwg", ".dxf", ".xlsx", ".xls", ".csv", ".png", ".jpg", ".jpeg"],
  mimeTypes: new Set([
    "application/pdf",
    "application/acad",
    "application/x-acad",
    "application/autocad_dwg",
    "image/vnd.dwg",
    "application/dxf",
    "image/vnd.dxf",
    "application/octet-stream",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-excel",
    "text/csv",
    "image/png",
    "image/jpeg",
  ]),
};

export function validateFiles(files: File[]): string | null {
  const real = files.filter((f) => f && f.size > 0);
  if (real.length > upload.maxFiles) return `Attach up to ${upload.maxFiles} files.`;
  let total = 0;
  for (const f of real) {
    const ext = f.name.toLowerCase().slice(f.name.lastIndexOf("."));
    if (!upload.extensions.includes(ext)) {
      return `"${f.name}" is not an accepted file type. Accepted: ${upload.extensions.join(", ")}.`;
    }
    if (f.type && !upload.mimeTypes.has(f.type)) {
      return `"${f.name}" could not be accepted as ${f.type}.`;
    }
    if (f.size > upload.maxBytesPerFile) return `"${f.name}" is larger than 15 MB.`;
    total += f.size;
  }
  if (total > upload.maxBytesTotal) return "Attachments exceed 25 MB in total. Send larger sets by file-transfer link in the notes.";
  return null;
}
