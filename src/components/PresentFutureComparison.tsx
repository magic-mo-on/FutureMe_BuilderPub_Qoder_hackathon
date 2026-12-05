import { DoodleAvatar } from "@/components/doodle/DoodleAvatar";
import { SquiggleArrow, Tape } from "@/components/doodle/Decor";
import type { AvatarSpec } from "@/lib/types";

export function PresentFutureComparison({
  present,
  future,
  presentLabel = "Present me",
  futureLabel = "Future me",
  compact = false,
}: {
  present: AvatarSpec;
  future: AvatarSpec;
  presentLabel?: string;
  futureLabel?: string;
  compact?: boolean;
}) {
  return (
    <div className="relative grid grid-cols-1 items-end gap-6 sm:grid-cols-2 sm:gap-10">
      <AvatarCard
        spec={present}
        label={presentLabel}
        subtitle="today's sketch"
        tilt="-1.5deg"
        compact={compact}
      />

      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-16 w-24 -translate-x-1/2 -translate-y-1/2 sm:block">
        <SquiggleArrow className="h-full w-full" />
      </div>
      <div className="pointer-events-none mx-auto h-12 w-16 rotate-90 sm:hidden" aria-hidden="true">
        <SquiggleArrow className="h-full w-full" />
      </div>

      <AvatarCard
        spec={future}
        label={futureLabel}
        subtitle="an imagined version"
        tilt="1.5deg"
        compact={compact}
        featured
      />
    </div>
  );
}

function AvatarCard({
  spec,
  label,
  subtitle,
  tilt,
  compact,
  featured = false,
}: {
  spec: AvatarSpec;
  label: string;
  subtitle: string;
  tilt: string;
  compact: boolean;
  featured?: boolean;
}) {
  return (
    <figure
      className={`relative mx-auto w-full max-w-[19rem] ${featured ? "floaty-slow" : ""}`}
      style={{ rotate: tilt }}
    >
      <div
        className={`relative rounded-[18px] border-2 bg-white p-2.5 ${
          featured
            ? "border-ink/80 shadow-[6px_7px_0_rgba(167,139,250,0.35)]"
            : "border-ink/30 shadow-[5px_6px_0_rgba(40,35,51,0.12)]"
        }`}
      >
        <Tape className="-top-3 left-1/2 -translate-x-1/2" />
        <div className={`overflow-hidden rounded-xl ${featured ? "bg-white" : "bg-white"}`}>
          <DoodleAvatar
            spec={spec}
            className={`w-full ${compact ? "h-auto" : ""}`}
            title={`${label} doodle: ${spec.characterName}`}
          />
        </div>
        <figcaption className="flex items-baseline justify-between gap-2 px-1.5 pb-1 pt-2">
          <span className="text-sm font-extrabold text-ink">{label}</span>
          <span className="hand text-sm text-ink-soft">{subtitle}</span>
        </figcaption>
      </div>
      {featured ? (
        <span className="absolute -right-2 -top-2 rotate-6 rounded-full border-2 border-ink bg-butter px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-ink">
          imagined
        </span>
      ) : null}
    </figure>
  );
}
