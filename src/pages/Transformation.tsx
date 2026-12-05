import { Link } from "react-router-dom";
import { ArrowRight, Info, Sparkles, Target, TrendingUp } from "lucide-react";
import { AppHeader, DemoBanner, SiteFooter } from "@/components/layout";
import { SectionLabel, Sticker } from "@/components/doodle/Decor";
import { levelLabel } from "@/lib/engine/analyze";
import { levelForXp } from "@/lib/types";
import { useProfile } from "@/store/ProfileContext";

const LEVEL_NAMES = ["Start", "Basics", "Building", "Confident", "Advanced"];

export default function Transformation() {
  const { profile } = useProfile();
  if (!profile) return null;

  const rows = profile.skillsView;
  const totalPresent = rows.reduce((sum, row) => sum + row.present, 0);
  const totalTarget = rows.reduce((sum, row) => sum + row.target, 0);
  const level = levelForXp(profile.xp);
  const closest = [...rows].sort((a, b) => b.present - a.present)[0];

  return (
    <div className="min-h-dvh">
      <AppHeader />
      <DemoBanner />

      <main className="site-shell py-7 sm:py-9">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel>the space between the sketches</SectionLabel>
            <h1 className="headline mt-1 text-3xl font-bold text-ink sm:text-4xl">My Transformation</h1>
            <p className="mt-1.5 max-w-2xl text-sm font-semibold leading-relaxed text-ink-soft">
              A comparison between where you say you are today and the targets implied by{" "}
              <span className="font-extrabold text-ink">{profile.aspirationTitle}</span>. These are
              estimates from your self-report — not a verified assessment.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-3 py-1.5 text-xs font-extrabold text-ink-soft">
              <TrendingUp className="h-3.5 w-3.5 text-grape-deep" /> {profile.xp} XP · Level {level.level}
            </span>
            <Link to="/dashboard/missions" className="btn-ink px-3.5 py-2 text-xs">
              <Target className="h-3.5 w-3.5" /> Missions
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <StatCard label="Skills being compared" value={`${rows.length}`} note="drawn from your chosen direction" />
          <StatCard
            label="Estimated starting strength"
            value={`${Math.round((totalPresent / Math.max(1, totalTarget)) * 100)}%`}
            note="of the target levels combined"
          />
          <StatCard
            label="Most established today"
            value={closest?.skill ?? "—"}
            note={closest ? `something to build from: ${levelLabel(closest.present)}` : ""}
          />
        </div>

        <section id="skills" className="mt-7 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="type-h3 font-extrabold text-ink">Skill gaps, honestly labelled</h2>
              <p className="mt-0.5 text-sm font-semibold text-ink-soft">
                Left to right: where you are now, and the level your future self keeps practising.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[0.65rem] font-extrabold uppercase tracking-wide text-ink-soft">
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-5 rounded-full bg-grape" /> now</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-5 rounded-full border-2 border-dashed border-grape-deep" /> target</span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {rows.map((row, index) => {
              const gap = row.target - row.present;
              return (
                <article
                  key={row.skill}
                  className="paper-card p-4 sm:p-5"
                  style={{ rotate: index % 2 === 0 ? "-0.2deg" : "0.2deg" }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-extrabold text-ink">{row.skill}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                      <span className="rounded-full bg-lavender/80 px-2.5 py-1 text-ink/80">{levelLabel(row.present)}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-ink-soft" />
                      <span className="rounded-full border border-ink/20 bg-white px-2.5 py-1 text-ink">
                        {row.target >= 4 ? "Advanced" : levelLabel(row.target)}
                      </span>
                      <span className={`rounded-full px-2 py-1 ${gap <= 1 ? "bg-sage/70" : gap === 2 ? "bg-butter/80" : "bg-peach/70"}`}>
                        {gap <= 0 ? "already close" : `+${gap} level${gap === 1 ? "" : "s"}`}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
                    {LEVEL_NAMES.map((name, levelIndex) => {
                      const now = levelIndex < row.present;
                      const target = levelIndex < row.target;
                      return (
                        <div key={name} className="flex flex-1 flex-col gap-1">
                          <span
                            className={`h-3 rounded-full border ${
                              now
                                ? "border-ink/30 bg-grape"
                                : target
                                  ? "border-2 border-dashed border-grape-deep/60 bg-white"
                                  : "border-ink/10 bg-cream"
                            }`}
                          />
                          <span className="text-center text-[0.56rem] font-bold uppercase tracking-wide text-ink-soft/70">
                            {name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="sr-only">
                    Current level {levelLabel(row.present)}, target level {levelLabel(row.target)}.
                  </p>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <p className="rounded-xl bg-cream/80 px-3 py-2 text-xs font-semibold leading-relaxed text-ink-soft">
                      <span className="font-extrabold text-ink/80">Why it matters: </span>
                      {row.note}
                    </p>
                    <p className="rounded-xl border border-dashed border-grape/50 bg-lavender/25 px-3 py-2 text-xs font-semibold leading-relaxed text-ink-soft">
                      <span className="font-extrabold text-ink/80">Next move: </span>
                      {row.nextStep}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <section className="paper-card p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-grape-deep" />
              <h2 className="type-h3 font-extrabold text-ink">Capabilities your future self is growing</h2>
            </div>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              Not claims about the future — the abilities implied by the path you chose.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.future.capabilities.map((capability) => (
                <span key={capability} className="tag">
                  {capability}
                </span>
              ))}
            </div>
            <blockquote className="mt-4 border-l-4 border-grape pl-3 text-sm font-bold italic text-ink">
              “{profile.future.motto}”
            </blockquote>
          </section>

          <section className="rounded-[20px] border-2 border-dashed border-ink/25 bg-white/70 p-5">
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-grape-deep" />
              <h2 className="text-base font-extrabold text-ink">Read this before trusting the numbers</h2>
            </div>
            <ul className="mt-2 space-y-2 text-xs font-semibold leading-relaxed text-ink-soft">
              <li>• Levels are estimated from the skills and keywords you typed — not tested.</li>
              <li>• Completing a mission earns XP and evolves your doodle; it does not verify mastery.</li>
              <li>• Your future self is a fictional character, not a forecast or a memory.</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/dashboard/missions" className="btn-grape px-4 py-2 text-xs">
                Close a gap with a mission
              </Link>
              <Link to="/onboard?mode=edit&return=avatar" className="btn-ghost px-4 py-2 text-xs">
                Update my skills
              </Link>
            </div>
          </section>
        </div>

        <div className="mt-6 flex items-center justify-center">
          <Sticker tone="sage">progress is a sketch, not a scoreboard</Sticker>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

function StatCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="paper-card p-4">
      <p className="text-[0.65rem] font-extrabold uppercase tracking-wider text-ink-soft">{label}</p>
      <p className="headline mt-1 text-xl font-bold leading-tight text-ink">{value}</p>
      <p className="mt-1 text-xs font-semibold text-ink-soft">{note}</p>
    </div>
  );
}
