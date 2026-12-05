import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { AppHeader, DemoBanner, SiteFooter } from "@/components/layout";
import { PresentFutureComparison } from "@/components/PresentFutureComparison";
import { SectionLabel, Sticker } from "@/components/doodle/Decor";
import { DASHBOARD_FEATURES } from "@/lib/engine/content";
import { generateDoodleAvatar, generateFutureAvatar } from "@/lib/engine";
import { levelForXp } from "@/lib/types";
import { useProfile } from "@/store/ProfileContext";

const FEATURE_ICONS = {
  talk: MessageCircleHeart,
  transformation: TrendingUp,
  missions: Target,
  skills: Compass,
} as const;

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return "Still awake";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function Dashboard() {
  const { profile } = useProfile();
  if (!profile) return null;

  const firstName = profile.name.trim().split(/\s+/)[0] || "you";
  const level = levelForXp(profile.xp);
  const nextMission = profile.missions.find(
    (mission) => !profile.completedMissions.includes(mission.id),
  );
  const completed = profile.completedMissions.length;

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-dvh">
      <AppHeader />
      <DemoBanner />

      <main className="site-shell py-7 sm:py-9">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel>{today}</SectionLabel>
            <h1 className="headline mt-1 text-3xl font-bold text-ink sm:text-4xl">
              {greeting()}, {firstName}.
            </h1>
            <p className="mt-1.5 max-w-xl text-sm font-semibold leading-relaxed text-ink-soft">
              Your journal is on the page where you left it. Today's direction:{" "}
              <span className="font-extrabold text-ink">{profile.aspirationTitle}</span>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-3 py-1.5 text-xs font-extrabold text-ink-soft">
              <Sparkles className="h-3.5 w-3.5 text-grape-deep" /> Level {level.level} · {level.name}
            </span>
            <Link
              to="/dashboard/privacy"
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-sage/40 px-3 py-1.5 text-xs font-extrabold text-ink/80 transition-colors hover:bg-sage/70"
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Your data, your call
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)]">
          <section className="paper-card relative p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="type-h3 font-extrabold text-ink">Present you, future possibility</h2>
                <p className="text-xs font-semibold text-ink-soft">
                  One is today's sketch. The other is an imagined direction — clearly labelled.
                </p>
              </div>
              <Link to="/dashboard/transformation" className="text-xs font-extrabold text-grape-deep underline decoration-2 underline-offset-2">
                See the gaps
              </Link>
            </div>
            <PresentFutureComparison
              present={generateDoodleAvatar(profile)}
              future={generateFutureAvatar(profile)}
              presentLabel={`${firstName} today`}
              futureLabel={profile.future.title}
              compact
            />
          </section>

          <div className="flex flex-col gap-4">
            <section className="paper-card p-5">
              <div className="flex items-center gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-lavender">
                  <Sparkles className="h-4 w-4 text-ink" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-ink-soft">Future self</p>
                  <p className="text-sm font-extrabold text-ink">{profile.future.title}</p>
                </div>
              </div>
              <p className="hand mt-3 text-xl leading-snug text-grape-deep">“{profile.future.motto}”</p>
              <p className="mt-2 text-xs font-semibold leading-relaxed text-ink-soft">
                {profile.future.subtitle}
              </p>
              <Link to="/dashboard/chat" className="btn-ink mt-4 w-full px-4 py-2 text-sm">
                <MessageCircleHeart className="h-4 w-4" /> Talk to Future Me
              </Link>
            </section>

            <section className="rounded-2xl border-2 border-dashed border-ink/25 bg-white/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-ink-soft">Next small step</p>
                <span className="text-xs font-extrabold text-grape-deep">
                  {completed}/{profile.missions.length} done
                </span>
              </div>
              {nextMission ? (
                <>
                  <p className="mt-1.5 text-sm font-extrabold leading-snug text-ink">{nextMission.title}</p>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-ink-soft">
                    {nextMission.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="tag">+{nextMission.xp} XP · {nextMission.effort}</span>
                    <Link to="/dashboard/missions" className="inline-flex items-center gap-1 text-xs font-extrabold text-ink underline decoration-2 underline-offset-2">
                      Open missions <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <p className="mt-1.5 text-sm font-extrabold text-ink">Every mission on this path is done.</p>
                  <p className="mt-1 text-xs font-semibold text-ink-soft">
                    Choose a new direction or revisit your growth map.
                  </p>
                </>
              )}
            </section>
          </div>
        </div>

        <section className="mt-8">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="type-h3 font-extrabold text-ink">Your four rooms</h2>
              <p className="text-sm font-semibold text-ink-soft">Everything the journal can do, one page away.</p>
            </div>
            <Sticker tone="butter" className="hidden sm:inline-flex">all functional</Sticker>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {DASHBOARD_FEATURES.map((feature, index) => {
              const Icon = FEATURE_ICONS[feature.key];
              return (
                <Link
                  key={feature.key}
                  to={feature.href}
                  className="group relative flex h-full flex-col rounded-[20px] border-2 border-ink/25 bg-white p-4 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-[5px_6px_0_rgba(40,35,51,0.12)]"
                  style={{ rotate: index % 2 === 0 ? "-0.4deg" : "0.4deg" }}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border-2 border-ink/80 bg-cream">
                    <Icon className="h-5 w-5 text-ink" />
                  </span>
                  <p className="mt-3 text-sm font-extrabold text-ink">{feature.title}</p>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-ink-soft">{feature.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-grape-deep">
                    Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-8 grid gap-4 rounded-[20px] border-2 border-ink/15 bg-lavender/40 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="hand text-xl text-grape-deep">a quiet reminder</p>
            <p className="mt-1 max-w-2xl text-sm font-semibold leading-relaxed text-ink/80">
              Talking to your future self is fun, but it does not earn XP. Only finishing real
              missions does — and only you can honestly confirm those.
            </p>
          </div>
          <Link to="/dashboard/missions" className="btn-ink px-4 py-2.5 text-sm">
            <Target className="h-4 w-4" /> Go do one small thing
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
