/**
 * Transactional email templates. Table layout and inline CSS for mail clients; the
 * black logo PNG is loaded from the public site. Every value is HTML-escaped.
 */
import { INQUIRY_TYPE_LABELS, type InquiryType } from "../schemas.ts";

export type SummaryRow = { label: string; value: string };
export type FileRow = { name: string; status: "uploaded" | "missing"; downloadUrl?: string };

export type EmailContent = { subject: string; html: string; text: string };

export type BrandContext = {
  /** Absolute public site URL, no trailing slash. */
  siteUrl: string;
  companyName: string;
  /** Shown as the reply address for customers. Empty while unconfirmed. */
  contactEmail: string;
};

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

const INK = "#000000";
const BODY = "#2A2A2A";
const MUTE = "#616161";
const RULE = "#D9D6D0";
const PAPER = "#FFFFFF";
const LIMESTONE = "#EBE7E0";
const SERIF = "'Libre Caslon Text', Georgia, 'Times New Roman', serif";
const SANS = "Archivo, Helvetica, Arial, sans-serif";

function layout(brand: BrandContext, title: string, bodyHtml: string, footnote: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:${LIMESTONE};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${LIMESTONE};padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:${PAPER};">
  <tr><td style="padding:36px 40px 24px 40px;border-bottom:1px solid ${RULE};">
    <img src="${escapeHtml(brand.siteUrl)}/brand/warsaw-logo-black-480.png" width="220" height="96" alt="${escapeHtml(brand.companyName)}" style="display:block;width:220px;height:auto;border:0;">
  </td></tr>
  <tr><td style="padding:32px 40px 8px 40px;font-family:${SERIF};font-size:26px;line-height:1.25;color:${INK};">${escapeHtml(title)}</td></tr>
  <tr><td style="padding:0 40px 32px 40px;font-family:${SANS};font-size:16px;line-height:1.6;color:${BODY};">${bodyHtml}</td></tr>
  <tr><td style="padding:20px 40px 32px 40px;border-top:1px solid ${RULE};font-family:${SANS};font-size:12px;line-height:1.6;color:${MUTE};">${footnote}</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

function rowsTable(rows: SummaryRow[]): string {
  const tr = rows
    .map(
      (r) =>
        `<tr><td style="padding:10px 0;border-top:1px solid ${RULE};font-family:${SANS};font-size:14px;color:${MUTE};vertical-align:top;width:40%;">${escapeHtml(r.label)}</td>` +
        `<td style="padding:10px 0 10px 16px;border-top:1px solid ${RULE};font-family:${SANS};font-size:14px;color:${BODY};vertical-align:top;white-space:pre-wrap;">${escapeHtml(r.value)}</td></tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:16px 0;border-bottom:1px solid ${RULE};">${tr}</table>`;
}

function filesList(files: FileRow[], withLinks: boolean): string {
  if (files.length === 0) return `<p style="margin:0 0 16px 0;color:${MUTE};">No files were attached.</p>`;
  const li = files
    .map((f) => {
      const name = escapeHtml(f.name);
      if (f.status === "missing") return `<li style="margin:4px 0;color:${MUTE};">${name} — <em>not received</em></li>`;
      if (withLinks && f.downloadUrl) return `<li style="margin:4px 0;"><a href="${escapeHtml(f.downloadUrl)}" style="color:${INK};">${name}</a> <span style="color:${MUTE};">(link valid 7 days)</span></li>`;
      return `<li style="margin:4px 0;">${name}</li>`;
    })
    .join("");
  return `<ul style="margin:8px 0 16px 20px;padding:0;">${li}</ul>`;
}

function textRows(rows: SummaryRow[]): string {
  return rows.map((r) => `${r.label}: ${r.value}`).join("\n");
}

function textFiles(files: FileRow[], withLinks: boolean): string {
  if (files.length === 0) return "No files were attached.";
  return files
    .map((f) => {
      if (f.status === "missing") return `- ${f.name} (not received)`;
      return withLinks && f.downloadUrl ? `- ${f.name}: ${f.downloadUrl} (valid 7 days)` : `- ${f.name}`;
    })
    .join("\n");
}

export type CustomerEmailInput = {
  brand: BrandContext;
  reference: string;
  type: InquiryType;
  name: string;
  rows: SummaryRow[];
  files: FileRow[];
};

export function renderCustomerConfirmation(input: CustomerEmailInput): EmailContent {
  const { brand, reference } = input;
  const kind = INQUIRY_TYPE_LABELS[input.type];
  const subject = `We have your inquiry — ${reference}`;
  const next: Record<InquiryType, string> = {
    modern_windows:
      "We will review the schedule and drawings, come back with any questions, and prepare a quotation organised by opening type with lead times confirmed at the time of quotation.",
    historic_replica:
      "We will review the building and the condition of the existing windows, and come back with questions or a proposed next step. On designated buildings, approvals are project-specific and we will say so plainly.",
    restoration:
      "We will review the photographs and the condition you described, and come back to arrange an assessment or with questions. Where a window can be repaired, we will recommend repairing it.",
  };
  const missing = input.files.filter((f) => f.status === "missing");
  const bodyHtml =
    `<p style="margin:0 0 16px 0;">Dear ${escapeHtml(input.name)},</p>` +
    `<p style="margin:0 0 16px 0;">Thank you. Your ${escapeHtml(kind.toLowerCase())} inquiry has been received and given the reference <strong>${escapeHtml(reference)}</strong>. Please quote it if you call or write.</p>` +
    `<p style="margin:0 0 8px 0;">What you sent:</p>` +
    rowsTable(input.rows) +
    `<p style="margin:16px 0 4px 0;">Files:</p>` +
    filesList(input.files, false) +
    (missing.length
      ? `<p style="margin:0 0 16px 0;color:${MUTE};">${missing.length === 1 ? "One file" : `${missing.length} files`} did not finish uploading. You can reply to this email with the file${missing.length === 1 ? "" : "s"} or a file-transfer link.</p>`
      : "") +
    `<p style="margin:16px 0 0 0;">What happens next: ${escapeHtml(next[input.type])}</p>`;
  const footnote =
    `${escapeHtml(brand.companyName)} · <a href="${escapeHtml(brand.siteUrl)}" style="color:${MUTE};">${escapeHtml(brand.siteUrl.replace(/^https?:\/\//, ""))}</a>` +
    `<br>Drawings and photographs are stored privately and used only to respond to this inquiry.`;
  const html = layout(brand, "Your inquiry has been received.", bodyHtml, footnote);
  const text =
    `Dear ${input.name},\n\nThank you. Your ${kind.toLowerCase()} inquiry has been received and given the reference ${reference}. Please quote it if you call or write.\n\n` +
    `What you sent:\n${textRows(input.rows)}\n\nFiles:\n${textFiles(input.files, false)}\n\n` +
    (missing.length ? `${missing.length} file(s) did not finish uploading. Reply to this email with the file(s) or a file-transfer link.\n\n` : "") +
    `What happens next: ${next[input.type]}\n\n${brand.companyName} · ${brand.siteUrl}\nDrawings and photographs are stored privately and used only to respond to this inquiry.\n`;
  return { subject, html, text };
}

export type StaffEmailInput = {
  brand: BrandContext;
  reference: string;
  type: InquiryType;
  rows: SummaryRow[];
  files: FileRow[];
  /** Deep link for staff, e.g. the Supabase dashboard row. */
  recordUrl?: string;
  receivedAt: string;
};

export function renderStaffNotification(input: StaffEmailInput): EmailContent {
  const kind = INQUIRY_TYPE_LABELS[input.type];
  const missing = input.files.filter((f) => f.status === "missing").length;
  const subject = `New ${kind.toLowerCase()} inquiry ${input.reference}${missing ? ` (${missing} file${missing === 1 ? "" : "s"} missing)` : ""}`;
  const bodyHtml =
    `<p style="margin:0 0 16px 0;">A new <strong>${escapeHtml(kind.toLowerCase())}</strong> inquiry arrived at ${escapeHtml(input.receivedAt)}. Reply to this email to answer the customer directly.</p>` +
    rowsTable(input.rows) +
    `<p style="margin:16px 0 4px 0;">Files (private; links expire in 7 days):</p>` +
    filesList(input.files, true) +
    `<p style="margin:16px 0 0 0;color:${MUTE};font-size:14px;">Attachments were uploaded by a member of the public and have not been scanned. Open them with the usual care, preferably in a viewer that does not run embedded content.</p>` +
    (input.recordUrl ? `<p style="margin:16px 0 0 0;"><a href="${escapeHtml(input.recordUrl)}" style="color:${INK};">Open the record</a></p>` : "");
  const footnote = `${escapeHtml(input.brand.companyName)} inquiry system · reference ${escapeHtml(input.reference)}`;
  const html = layout(input.brand, `New inquiry: ${input.reference}`, bodyHtml, footnote);
  const text =
    `New ${kind.toLowerCase()} inquiry ${input.reference} received ${input.receivedAt}.\nReply to this email to answer the customer directly.\n\n` +
    `${textRows(input.rows)}\n\nFiles (private; links expire in 7 days):\n${textFiles(input.files, true)}\n\n` +
    `Attachments were uploaded by a member of the public and have not been scanned; open them with care.\n` +
    (input.recordUrl ? `\nRecord: ${input.recordUrl}\n` : "");
  return { subject, html, text };
}
