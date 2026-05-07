import { cn } from "@/lib/utils";

type SectionEyebrowProps = {
  children: React.ReactNode;
  /** Center bar + label (e.g. section headers on home) */
  centered?: boolean;
  className?: string;
};

export function SectionEyebrow({
  children,
  centered = false,
  className,
}: SectionEyebrowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3",
        centered && "justify-center",
        className,
      )}
    >
      <span
        className="h-1 w-8 shrink-0 rounded-full bg-[#fe4c1c] shadow-[0_0_18px_rgba(254,76,28,0.32)]"
        aria-hidden
      />
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#fe4c1c] md:text-xs md:tracking-[0.14em]">
        {children}
      </p>
    </div>
  );
}
