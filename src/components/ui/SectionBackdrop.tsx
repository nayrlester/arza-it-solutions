type Tone = "white" | "muted";

export type SectionBackdropVisualWeight = "default" | "layered";

type SectionBackdropProps = {
  tone: Tone;
  /** Optional faint side photo — omit for a cleaner flat surface */
  image?: string;
  imageSide?: "left" | "right";
  orbs?: boolean;
  /**
   * `layered` — stronger side photography + softer scrim + slightly richer mesh/orbs
   * (Engitech-style depth on key landing sections). Default keeps subtler global treatment.
   */
  visualWeight?: SectionBackdropVisualWeight;
};

export function SectionBackdrop({
  tone,
  image,
  imageSide = "right",
  orbs = true,
  visualWeight = "default",
}: SectionBackdropProps) {
  const isWhite = tone === "white";
  const layered = visualWeight === "layered";
  const fadeFrom = isWhite ? "#ffffff" : "#f4f6fa";

  const fadeMid = isWhite
    ? layered
      ? "rgba(255,255,255,0.52)"
      : "rgba(255,255,255,0.72)"
    : layered
      ? "rgba(244,246,250,0.55)"
      : "rgba(244,246,250,0.76)";

  const gradMidStop = layered ? "32%" : "40%";
  const gradEndStop = layered ? "88%" : "78%";

  const dotOpacity = layered ? 0.36 : 0.28;
  const dotAlpha = isWhite
    ? layered
      ? "rgba(12,30,60,0.028)"
      : "rgba(12,30,60,0.022)"
    : layered
      ? "rgba(12,30,60,0.04)"
      : "rgba(12,30,60,0.032)";

  const imageOpacityClass = layered
    ? "opacity-[0.13] sm:opacity-[0.155] md:opacity-[0.18]"
    : "opacity-[0.09] sm:opacity-[0.1] md:opacity-[0.12]";

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div
        className={
          isWhite
            ? "absolute inset-0 bg-gradient-to-b from-white via-white to-[#fafbfc]"
            : layered
              ? "absolute inset-0 bg-gradient-to-br from-[#f2f4f8] via-[#f0f2f6] to-[#e8ecf2]"
              : "absolute inset-0 bg-gradient-to-br from-[#f4f6fa] via-[#f3f5f8] to-[#eef1f5]"
        }
      />

      <div
        className="absolute inset-0"
        style={{
          opacity: dotOpacity,
          backgroundImage: `radial-gradient(${dotAlpha} 1px, transparent 1px)`,
          backgroundSize: layered ? "26px 26px" : "28px 28px",
        }}
      />

      {orbs && (
        <>
          {isWhite ? (
            <>
              <div
                className={`absolute right-0 top-1/3 h-[min(70vw,380px)] w-[min(70vw,380px)] translate-x-1/4 rounded-full blur-3xl ${
                  layered
                    ? "bg-[#0c1e3c]/[0.042]"
                    : "bg-[#0c1e3c]/[0.028]"
                }`}
              />
              <div
                className={`absolute -left-24 bottom-0 h-64 w-64 rounded-full blur-3xl ${
                  layered
                    ? "bg-[#fe4c1c]/[0.048]"
                    : "bg-[#fe4c1c]/[0.035]"
                }`}
              />
            </>
          ) : (
            <>
              <div
                className={`absolute -left-28 top-0 h-72 w-72 rounded-full blur-3xl ${
                  layered
                    ? "bg-[#0c1e3c]/[0.048]"
                    : "bg-[#0c1e3c]/[0.035]"
                }`}
              />
              <div
                className={`absolute -right-20 bottom-1/4 h-64 w-64 rounded-full blur-3xl ${
                  layered
                    ? "bg-[#fe4c1c]/[0.068]"
                    : "bg-[#fe4c1c]/[0.05]"
                }`}
              />
            </>
          )}
        </>
      )}

      {image && (
        <div
          className={`absolute inset-y-0 w-full max-md:opacity-100 md:w-[min(52%,520px)] ${
            imageSide === "right" ? "right-0" : "left-0"
          }`}
        >
          <div
            className={`absolute inset-0 bg-cover bg-no-repeat ${imageOpacityClass}`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundPosition:
                imageSide === "right" ? "28% center" : "72% center",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to ${
                imageSide === "right" ? "left" : "right"
              }, ${fadeFrom} 0%, ${fadeMid} ${gradMidStop}, transparent ${gradEndStop})`,
            }}
          />
        </div>
      )}
    </div>
  );
}
