import { Lock, Sparkles, Trophy } from "lucide-react";
import { buildAchievements } from "@/lib/engine/missions";
import { levelForXp, type Profile } from "@/lib/types";
import { DoodleStar } from "@/components/doodle/Decor";

export function ProgressTracker({ profile }: { profile: Profile }) {
  const level = levelForXp(profile.xp);
  const nextFloor = level.ceiling;
  const progress =
    nextFloor === null
      ? 1
      : Math.min(1, Math.max(0, (profile.xp - level.floor) / (nextFloor - level.floor)));
  const unlocked = profile.missions.filter((mission) =>
    profile.completedMissions.includes(mission.id),
  );

  return (
    <section className="paper-card relative overflow-hidden p-5 sm:p-6">
      <div className="absolute -right-6 -top-6 opacity-60" aria-hidden="true">
        <DoodleStar className="h-24 w-24 rotate-12" color="#EDE6FF" />
      </div>
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="relative grid h-20 w-20 shrink-0 place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#F1E9DC" strokeWidth="10" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#A78BFA"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${progress * 264} 264`}
              />
            </svg>
            <div className="relative text-center">
              <p className="text-[0.6rem] font-extrabold uppercase tracking-widest text-ink-soft">Level</p>
              <p className="headline text-2xl font-bold leading-none text-ink">{level.level}</p>
            </div>
          </div>
          <div>
            <p className="hand text-[1.15rem] text-grape-deep">Your sketch is evolving</p>
            <p className="text-lg font-extrabold text-ink">{level.name}</p>
            <p className="text-sm font-semibold text-ink-soft">
              {profile.xp} XP · {level.ceiling === null ? "top level reached" : `${level.ceiling - profile.xp} to next`}
            </p>
          </div>
        </div>

        <div className="flex-1">
          <div className="h-4 overflow-hidden rounded-full border-2 border-ink/20 bg-white">
            <div
              className="h-full rounded-full bg-gradient-to-r from-grape via-lavender to-sky transition-all duration-700"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-ink-soft">
            <span>{unlocked.length} / {profile.missions.length} missions complete</span>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-grape-deep" />
              {unlocked.length} doodle upgrade{unlocked.length === 1 ? "" : "s"} unlocked
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AchievementsGrid({ profile }: { profile: Profile }) {
  const achievements = buildAchievements(
    profile.xp,
    profile.completedMissions,
    profile.missions.length,
    profile.chat.length,
  );

  return (
    <section>
      <div className="flex items-center gap-2">
        <Trophy className="h-5 w-5 text-grape-deep" />
        <h2 className="type-h3 font-extrabold text-ink">Little badges</h2>
      </div>
      <p className="mt-1 text-sm font-semibold text-ink-soft">
        Earned by finishing real things — never by chatting alone.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`relative rounded-2xl border-2 p-3.5 ${
              achievement.earned
                ? "border-ink/70 bg-white shadow-[3px_3px_0_rgba(40,35,51,0.1)]"
                : "border-dashed border-ink/20 bg-white/50"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`grid h-9 w-9 place-items-center rounded-full border-2 ${
                  achievement.earned ? "border-ink bg-butter" : "border-ink/20 bg-cream"
                }`}
              >
                {achievement.earned ? (
                  <DoodleStar className="h-5 w-5" color={achievement.glyph === "heart" ? "#FFD9E0" : "#FFE9AE"} />
                ) : (
                  <Lock className="h-4 w-4 text-ink-soft/50" />
                )}
              </span>
              <p className={`text-sm font-extrabold ${achievement.earned ? "text-ink" : "text-ink-soft/60"}`}>
                {achievement.title}
              </p>
            </div>
            <p className={`mt-2 text-xs font-semibold ${achievement.earned ? "text-ink-soft" : "text-ink-soft/50"}`}>
              {achievement.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
