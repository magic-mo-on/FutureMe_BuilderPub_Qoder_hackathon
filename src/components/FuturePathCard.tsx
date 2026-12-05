import { Check } from "lucide-react";
import { AspirationGlyph } from "@/components/doodle/Glyphs";
import type { Aspiration } from "@/lib/engine/content";

export function FuturePathCard({
  aspiration,
  selected,
  onSelect,
  index = 0,
}: {
  aspiration: Aspiration;
  selected: boolean;
  onSelect: () => void;
  index?: number;
}) {
  const tilt = ["-1.2deg", "0.8deg", "-0.6deg", "1deg"][index % 4];
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      style={{ rotate: selected ? "0deg" : tilt }}
      className={`group relative flex h-full flex-col items-start gap-3 rounded-[22px] border-2 p-4 text-left transition-all duration-200 sm:p-5 ${
        selected
          ? "border-ink bg-lavender shadow-[5px_6px_0_rgba(40,35,51,0.16)]"
          : "border-ink/25 bg-white hover:-translate-y-1 hover:border-ink hover:shadow-[4px_5px_0_rgba(40,35,51,0.1)]"
      }`}
    >
      <div className="flex w-full items-start justify-between gap-2">
        <span
          className={`grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink/85 ${
            selected ? "bg-white" : "bg-cream"
          }`}
        >
          <AspirationGlyph icon={aspiration.icon} className="h-10 w-10 text-ink" />
        </span>
        <span
          className={`mt-1 grid h-6 w-6 place-items-center rounded-full border-2 border-ink transition-opacity ${
            selected ? "bg-ink text-cream opacity-100" : "opacity-0 group-hover:opacity-30"
          }`}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      </div>
      <span className="text-[1.02rem] font-extrabold leading-snug text-ink">
        {aspiration.title}
      </span>
      <span className="text-sm font-semibold leading-relaxed text-ink-soft">
        {aspiration.tagline}
      </span>
      <span className="mt-auto hidden text-xs font-bold leading-relaxed text-ink-soft/80 sm:block">
        {aspiration.blurb}
      </span>
    </button>
  );
}
