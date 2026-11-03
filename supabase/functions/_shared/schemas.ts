/**
 * Inquiry schemas shared by the browser (early feedback) and the Edge Functions
 * (the authoritative check). Runs in Node, the browser and Deno; no runtime globals.
 *
 * Three workflows, one payload shape: common contact fields, a `type`, and the
 * workflow-specific fields. Unknown keys are rejected by the server.
 */
import { z } from "zod";

export const INQUIRY_TYPES = ["modern_windows", "historic_replica", "restoration"] as const;
export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const CONTACT_ROLES = ["developer", "architect", "contractor", "owner", "consultant", "other"] as const;

export const PROJECT_TYPES = [
  "New multifamily building",
  "Multifamily renovation",
  "Commercial or mixed use",
  "Single-family or townhouse",
  "Landmark or historic building",
  "Other",
] as const;

export const PROJECT_STAGES = [
  "Concept or feasibility",
  "Schematic design",
  "Design development",
  "Construction documents",
  "Bidding or procurement",
  "Under construction",
] as const;

export const TIMEFRAMES = ["Within 3 months", "3 to 6 months", "6 to 12 months", "More than 12 months", "Not yet known"] as const;

export const MANUFACTURERS = ["No preference yet", "Oknoplast", "Aurora", "Cypress", "Undecided between options"] as const;

export const LANDMARK_DESIGNATIONS = [
  "Individual landmark",
  "Within a historic district",
  "Not designated",
  "Unknown",
] as const;

export const WINDOW_CONDITIONS = [
  "Mostly sound, minor repairs",
  "Mixed: some sound, some failing",
  "Widespread deterioration",
  "Previously replaced, not original",
  "Unknown",
] as const;

export const PROPERTY_TYPES = [
  "Brownstone or rowhouse",
  "Apartment or co-op building",
  "Detached house",
  "Commercial or institutional",
  "Religious or civic",
  "Other",
] as const;

export const HISTORIC_STATUSES = [
  "Designated landmark or in a historic district",
  "Historic but not designated",
  "Not historic",
  "Unknown",
] as const;

export const ATTACHMENT_KINDS = ["window_schedule", "drawing", "photo", "other"] as const;
export type AttachmentKind = (typeof ATTACHMENT_KINDS)[number];

const trimmed = (min: number, max: number, message: string) => z.string().trim().min(min, message).max(max, `Keep this under ${max} characters.`);
const optionalText = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`).optional().default("");

const QUANTITY_MESSAGE = "Enter an approximate number of windows.";
const quantity = z.preprocess(
  (v) => (typeof v === "string" ? (v.trim() === "" ? undefined : Number(v.trim())) : v),
  z.number({ message: QUANTITY_MESSAGE }).int(QUANTITY_MESSAGE).min(1, QUANTITY_MESSAGE).max(100000, QUANTITY_MESSAGE),
);

/** Fields present on every workflow. */
export const contactSchema = z.object({
  name: trimmed(2, 120, "Enter your name."),
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(200),
  phone: trimmed(7, 40, "Enter a phone number we can reach you on.").regex(/^[+()\d\s.\-]+$/, "Use digits, spaces, parentheses or dashes."),
  company: optionalText(160),
  role: z.preprocess((v) => (v === "" || v == null ? "other" : v), z.enum(CONTACT_ROLES)),
});

/** The manifest of files the browser intends to upload; validated before any URL is issued. */
export const fileManifestEntrySchema = z.object({
  name: trimmed(1, 255, "File name is required."),
  size: z.number().int().positive(),
  kind: z.enum(ATTACHMENT_KINDS).default("other"),
});
export type FileManifestEntry = z.infer<typeof fileManifestEntrySchema>;

const base = contactSchema.extend({
  notes: optionalText(4000),
  consent: z.literal(true, { message: "Please confirm you have read how we handle your information." }),
  files: z.array(fileManifestEntrySchema).max(5, "Attach up to 5 files.").default([]),
  // Anti-abuse fields.
  website: z.string().max(0).optional().default(""), // honeypot: must stay empty
  startedAt: z.number().int().positive(),
  idempotencyKey: z.string().uuid(),
  turnstileToken: z.string().min(1, "Please complete the verification.").max(4096),
  sourceUrl: z.string().url().max(500).optional(),
});

export const modernWindowsSchema = base.extend({
  type: z.literal("modern_windows"),
  company: trimmed(1, 160, "Enter your company or practice."),
  projectAddress: trimmed(5, 240, "Enter the project address or neighbourhood."),
  projectType: z.enum(PROJECT_TYPES, { message: "Choose a project type." }),
  windowQuantity: quantity,
  projectStage: z.enum(PROJECT_STAGES, { message: "Choose the current project stage." }),
  timeframe: z.enum(TIMEFRAMES, { message: "Choose a target installation timeframe." }),
  preferredManufacturer: z.enum(MANUFACTURERS).default("No preference yet"),
});

export const historicReplicaSchema = base.extend({
  type: z.literal("historic_replica"),
  projectAddress: trimmed(5, 240, "Enter the building address."),
  landmarkDesignation: z.enum(LANDMARK_DESIGNATIONS, { message: "Choose the designation, or Unknown." }),
  windowQuantity: quantity,
  architectContact: optionalText(240),
  existingCondition: z.enum(WINDOW_CONDITIONS, { message: "Describe the condition of the existing windows." }),
});

export const restorationSchema = base.extend({
  type: z.literal("restoration"),
  projectAddress: trimmed(5, 240, "Enter the property address."),
  propertyType: z.enum(PROPERTY_TYPES, { message: "Choose the property type." }),
  windowQuantity: quantity,
  existingCondition: z.enum(WINDOW_CONDITIONS, { message: "Describe the condition of the windows." }),
  historicStatus: z.enum(HISTORIC_STATUSES, { message: "Choose the historic status, or Unknown." }),
});

export const inquirySchema = z.discriminatedUnion("type", [modernWindowsSchema, historicReplicaSchema, restorationSchema]);

export type InquiryInput = z.input<typeof inquirySchema>;
export type InquiryData = z.output<typeof inquirySchema>;
export type ModernWindowsData = z.output<typeof modernWindowsSchema>;
export type HistoricReplicaData = z.output<typeof historicReplicaSchema>;
export type RestorationData = z.output<typeof restorationSchema>;

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  modern_windows: "Modern window systems",
  historic_replica: "Historic replication",
  restoration: "Window restoration",
};

/** Flattens zod issues to one message per top-level field. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/**
 * Human-readable summary rows for emails and the success screen.
 * Only business fields; never the anti-abuse fields.
 */
export function summarize(data: InquiryData): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = [
    { label: "Name", value: data.name },
    ...(data.company ? [{ label: "Company", value: data.company }] : []),
    { label: "Email", value: data.email },
    { label: "Phone", value: data.phone },
  ];
  switch (data.type) {
    case "modern_windows":
      rows.push(
        { label: "Project address", value: data.projectAddress },
        { label: "Project type", value: data.projectType },
        { label: "Estimated windows", value: String(data.windowQuantity) },
        { label: "Project stage", value: data.projectStage },
        { label: "Target timeframe", value: data.timeframe },
        { label: "Preferred manufacturer", value: data.preferredManufacturer },
      );
      break;
    case "historic_replica":
      rows.push(
        { label: "Building address", value: data.projectAddress },
        { label: "Landmark designation", value: data.landmarkDesignation },
        { label: "Approximate windows", value: String(data.windowQuantity) },
        ...(data.architectContact ? [{ label: "Architect or consultant", value: data.architectContact }] : []),
        { label: "Existing window condition", value: data.existingCondition },
      );
      break;
    case "restoration":
      rows.push(
        { label: "Property address", value: data.projectAddress },
        { label: "Property type", value: data.propertyType },
        { label: "Number of windows", value: String(data.windowQuantity) },
        { label: "Window condition", value: data.existingCondition },
        { label: "Historic status", value: data.historicStatus },
      );
      break;
  }
  if (data.notes) rows.push({ label: "Notes", value: data.notes });
  return rows;
}
