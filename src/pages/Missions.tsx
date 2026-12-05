import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Lock, Sparkles, Target, Unlock } from "lucide-react";
import { AppHeader, DemoBanner, SiteFooter } from "@/components/layout";
import { MissionCard } from "@/components/MissionCard";
import { AchievementsGrid, ProgressTracker } from "@/components/ProgressTracker";
import { SectionLabel, Sticker } from "@/components/doodle/Decor";
import { levelForXp, type Mission } from "@/lib/types";
import { useProfile } from "@/store/ProfileContext";

type Filter = "open" | "done" | "all";

export default function Missions() {
  const { profile, completeMission } = useProfile();
  const [filter, setFilter] = useState<Filter>("open");
  const [celebrate, setCelebrate] = useState<Mission | null>(null);

  useEffect(() => {
    if (!celebrate) return;
    const timer = window.setTimeout(() => setCelebrate(null), 5000);
    return () => window.clearTimeout(timer);
  }, [celebrate]);

  if (!profile) return null;

  const open = profile.missions.filter((mission) => !profile.completedMissions.includes(mission.id));
  const done = profile.missions.filter((mission) => profile.completedMissions.includes(mission.id));
  const shown = filter === "open" ? open : filter === "done" ? done : profile.missions;
  const level = levelForXp(profile.xp);

  const handleComplete = (mission: Mission) => {
    const before = levelForXp(profile.xp);
    completeMission(mission);
    const after = levelForXp(profile.xp + mission.xp);
    setCelebrate(mission);
    toast.success("Genuinely finished — sketched in.", {
      description: `+${mission.xp} XP · unlocked “${mission.unlock.label}” for your doodle`,
    });
    if (after.level > before.level) {
      window.setTimeout(() => {
        toast(`Level ${after.level}: ${after.name}`, {
          description: "Your character sheet just gained a new line.",
        });
      }, 900);
    }
    if (filter === "open") setFilter("open");
  };

  return (
    <div className="min-h-dvh">
      <AppHeader />
      <DemoBanner />

      <main className="site-shell py-7 sm:py-9">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel>the part that actually changes you</SectionLabel>
            <h1 className="headline mt-1 text-3xl font-bold text-ink sm:text-4xl">My Missions</h1>
            <p className="mt-1.5 max-w-2xl text-sm font-semibold leading-relaxed text-ink-soft">
              Small, real, finishable steps toward{" "}
              <span className="font-extrabold text-ink">{profile.future.title}</span>. XP only comes
              from work you honestly confirm — never from chatting.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-3 py-1.5 text-xs font-extrabold text-ink-soft">
              <Sparkles className="h-3.5 w-3.5 text-grape-deep" /> {open.length} open · {done.length} done
            </span>
            <Link to="/dashboard/transformation" className="btn-ghost px-3.5 py-2 text-xs">
              See my growth
            </Link>
          </div>
        </div>

        <div className="mt-5">
          <ProgressTracker profile={profile} />
        </div>

        {celebrate ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-butter/80 p-4 pop-in">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-white text-lg">
                ✏️
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">“{celebrate.title}” is on the page.</p>
                <p className="text-xs font-semibold text-ink-soft">
                  +{celebrate.xp} XP · Your doodle gained {celebrate.unlock.label.toLowerCase()}.
                </p>
              </div>
            </div>
            <Link to="/dashboard" className="text-xs font-extrabold text-ink underline decoration-2 underline-offset-2">
              See the evolution →
            </Link>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border-2 border-ink/20 bg-white p-1" role="tablist" aria-label="Filter missions">
            {(
              [
                ["open", `Open (${open.length})`],
                ["done", `Done (${done.length})`],
                ["all", `All (${profile.missions.length})`],
              ] as [Filter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                  filter === key ? "bg-ink text-cream" : "text-ink-soft hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft">
            <Target className="h-3.5 w-3.5 text-grape-deep" /> Level {level.level} · {profile.xp} XP
          </p>
        </div>

        {shown.length ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((mission, index) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                completed={profile.completedMissions.includes(mission.id)}
                onComplete={handleComplete}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-[20px] border-2 border-dashed border-ink/25 bg-white/70 p-8 text-center">
            <p className="hand text-2xl text-grape-deep">
              {filter === "open" ? "Nothing left open on this path." : "Nothing here yet."}
            </p>
            <p className="mx-auto mt-1 max-w-md text-sm font-semibold text-ink-soft">
              {filter === "open"
                ? "Every mission is complete — pick a new direction, or revisit the ones you finished."
                : "Missions you genuinely finish will appear here with their unlocked doodle upgrades."}
            </p>
            {filter === "open" ? (
              <Link to="/future-path" className="btn-grape mt-4 px-4 py-2 text-sm">
                Sketch a new direction
              </Link>
            ) : null}
          </div>
        )}

        <section className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <AchievementsGrid profile={profile} />

          <div className="flex flex-col gap-4">
            <section className="paper-card p-5">
              <h2 className="type-h3 font-extrabold text-ink">Doodle upgrades</h2>
              <p className="mt-1 text-sm font-semibold text-ink-soft">
                Each finished mission adds something visible to your present doodle.
              </p>
              <ul className="mt-3 space-y-2">
                {profile.missions.map((mission) => {
                  const unlocked = profile.completedMissions.includes(mission.id);
                  return (
                    <li
                      key={mission.id}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-bold ${
                        unlocked ? "border-ink/30 bg-sage/30 text-ink" : "border-dashed border-ink/20 text-ink-soft"
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        {unlocked ? (
                          <Unlock className="h-3.5 w-3.5 text-grape-deep" />
                        ) : (
                          <Lock className="h-3.5 w-3.5" />
                        )}
                        {mission.unlock.label}
                      </span>
                      <span className="truncate pl-2 text-[0.9em] font-semibold text-ink-soft/80">{mission.title}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <div className="rounded-2xl border-2 border-dashed border-ink/25 bg-white/70 p-4">
              <Sticker tone="sky" className="scale-90">the rule</Sticker>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">
                You are the judge. Mark a mission complete only when the “Done means” bar is actually
                met — the XP and avatar evolution are worth more that way.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
