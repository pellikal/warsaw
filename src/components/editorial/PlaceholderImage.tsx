/**
 * Clearly-marked temporary image plate.
 *
 * The site launches with licensed architectural photography, manufacturer-approved
 * media and genuine project photographs only. Until those are supplied, every image
 * position is held by this plate, which names the intended photograph so nobody
 * mistakes it for a finished asset. Replace with <Image> once assets are licensed.
 */
type Props = {
  /** What photograph belongs here, e.g. "Restored brownstone sash, Park Slope". */
  intent: string;
  tone?: "limestone" | "zinc";
  /** CSS aspect-ratio, e.g. "4 / 5". Omit to control it with aspect-* classes. */
  ratio?: string;
  className?: string;
};

export function PlaceholderImage({ intent, tone = "limestone", ratio, className = "" }: Props) {
  const ground = tone === "limestone" ? "bg-limestone" : "bg-zinc";
  const frame = tone === "limestone" ? "border-limestone-deep" : "border-zinc-deep";
  return (
    <div
      role="img"
      aria-label={`Placeholder for photograph: ${intent}`}
      className={`relative w-full overflow-hidden ${ground} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <div className={`absolute inset-4 border ${frame}`} aria-hidden="true" />
      <p className="absolute inset-x-0 bottom-0 p-6 text-xs leading-relaxed text-mute" aria-hidden="true">
        <span className="block font-medium text-body">Photograph to be supplied</span>
        {intent}
      </p>
    </div>
  );
}
