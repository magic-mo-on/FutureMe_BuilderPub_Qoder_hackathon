import { useState } from "react";
import { Check, Clock, Gem, Info, Lock, Unlock } from "lucide-react";
import type { Mission } from "@/lib/types";

const DIFFICULTY_LABEL: Record<Mission["difficulty"], string> = {
  gentle: "Gentle",
  focused: "Focused",
  stretch: "Stretch",
};

const DIFFICULTY_TONE: Record<Mission["difficulty"], string> = {
  gentle: "bg-sage/70",
  focused: "bg-sky/70",
  stretch: "bg-peach/80",
};

export function MissionCard({
  mission,
  completed,
  onComplete,
  index = 0,
}: {
  mission: Mission;
  completed: boolean;
  onComplete: (mission: Mission) => void;
  index?: number;
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <article
      className={`relative flex h-full flex-col rounded-[20px] border-2 p-4 transition-all sm:p-5 ${
        completed
          ? "border-ink/25 bg-sage/25"
          : "border-ink/30 bg-white shadow-[4px_5px_0_rgba(40,35,51,0.07)] hover:-translate-y-0.5 hover:shadow-[5px_6px_0_rgba(40,35,51,0.1)]"
      }`}
      style={{ rotate: completed ? "0deg" : `${index % 2 === 0 ? "-0.35deg" : "0.35deg"}` }}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 ${
            completed ? "border-ink bg-ink text-cream" : "border-ink/30 bg-cream text-transparent"
          }`}
          aria-hidden="true"
        >
          <Check className="h-4 w-4" strokeWidth={3} />
        </span>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <span className={`rounded-full border border-ink/20 px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider ${DIFFICULTY_TONE[mission.difficulty]}`}>
            {DIFFICULTY_LABEL[mission.difficulty]}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-ink/20 bg-butter/80 px-2 py-0.5 text-[0.65rem] font-extrabold text-ink">
            <Gem className="h-3 w-3" /> {mission.xp} XP
          </span>
        </div>
      </div>

      <h3 className={`mt-3 text-[1.05rem] font-extrabold leading-snug ${completed ? "text-ink-soft line-through decoration-2" : "text-ink"}`}>
        {mission.title}
      </h3>
      <p className="mt-1.5 text-sm font-semibold leading-relaxed text-ink-soft">{mission.description}</p>

      <div className="mt-3 rounded-xl border border-dashed border-ink/20 bg-cream/60 p-3">
        <p className="flex items-start gap-1.5 text-xs font-bold text-ink/80">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-grape-deep" />
          <span>
            <span className="uppercase tracking-wide">Done means:</span> {mission.criteria}
          </span>
        </p>
      </div>

      <p className="mt-2 text-xs font-semibold italic leading-relaxed text-ink-soft/85">
        Why it matters: {mission.why}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 text-[0.7rem] font-bold text-ink-soft">
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> {mission.effort}
        </span>
        <span className="inline-flex items-center gap-1">
          {completed ? <Unlock className="h-3.5 w-3.5 text-grape-deep" /> : <Lock className="h-3.5 w-3.5" />}
          {mission.unlock.label}
        </span>
        <span className="rounded-full bg-lavender/70 px-2 py-0.5 text-ink/75">{mission.skill}</span>
      </div>

      <div className="mt-3">
        {completed ? (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-xs font-extrabold text-ink-soft">
            <Check className="h-3.5 w-3.5 text-grape-deep" /> Completed — doodle upgrade unlocked
          </p>
        ) : confirming ? (
          <div className="rounded-xl border-2 border-ink/30 bg-cream p-3">
            <p className="text-xs font-bold text-ink">
              You confirmed this is genuinely done against the criteria above?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className="btn-ink px-3 py-1.5 text-xs"
                onClick={() => {
                  setConfirming(false);
                  onComplete(mission);
                }}
              >
                Yes, I finished it
              </button>
              <button
                type="button"
                className="btn-ghost px-3 py-1.5 text-xs"
                onClick={() => setConfirming(false)}
              >
                Not yet
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="btn-ghost w-full px-3 py-2 text-xs"
            onClick={() => setConfirming(true)}
          >
            <Check className="h-3.5 w-3.5" /> Mark complete
          </button>
        )}
      </div>
    </article>
  );
}
