import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  Feather,
  Lock,
  MessageCircleHeart,
  Sparkles,
  Wand2,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { PresentFutureComparison } from "@/components/PresentFutureComparison";
import { DoodleGlyph } from "@/components/doodle/Glyphs";
import { DoodleStar, SectionLabel, Sparkle, Sticker } from "@/components/doodle/Decor";
import { analyzeUserProfile } from "@/lib/engine/analyze";
import { DEMO_DRAFT } from "@/lib/demo";
import { useProfile } from "@/store/ProfileContext";

const SAMPLE = analyzeUserProfile(DEMO_DRAFT, 7);

const STEPS = [
  {
    title: "Discover yourself",
    body: "Pick traits, interests, skills and the future you're reaching for.",
    icon: <Compass className="h-5 w-5" />,
    tone: "bg-lavender",
  },
  {
    title: "Choose your future",
    body: "Point at who you want to become — a role, a craft, or your own words.",
    icon: <Wand2 className="h-5 w-5" />,
    tone: "bg-sky",
  },
  {
    title: "Meet your future self",
    body: "Watch your doodle evolve, then ask that imagined you for advice.",
    icon: <Sparkles className="h-5 w-5" />,
    tone: "bg-peach",
  },
  {
    title: "Grow into that person",
    body: "Finish small real missions. Your avatar and XP grow with the work.",
    icon: <Feather className="h-5 w-5" />,
    tone: "bg-butter",
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const { profile, loadDemo } = useProfile();

  const tryDemo = () => {
    const demo = loadDemo();
    if (demo) navigate("/dashboard");
  };

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden pb-10 pt-8 sm:pt-14">
          <div className="pointer-events-none absolute -left-10 top-24 hidden opacity-70 lg:block" aria-hidden="true">
            <Sparkle className="h-8 w-8" />
          </div>
          <div className="pointer-events-none absolute right-6 top-10 hidden rotate-12 lg:block" aria-hidden="true">
            <DoodleStar className="h-14 w-14" />
          </div>

          <div className="site-shell grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6">
            <div className="relative">
              <Sticker tone="lavender" className="rotate-[-2deg]">
                <Sparkles className="h-3.5 w-3.5" /> a doodle journal for your future
              </Sticker>
              <h1 className="headline type-hero mt-4 font-bold text-ink">
                Meet the person
                <br className="hidden sm:block" /> you're <span className="ink-underline">becoming</span>.
              </h1>
              <p className="mt-5 max-w-xl text-[1.05rem] font-semibold leading-relaxed text-ink-soft sm:text-lg">
                What if your future self could guide you today? Discover your personality, create
                your future avatar, and start becoming the person you imagine.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/onboard" className="btn-ink px-6 py-3.5 text-sm sm:text-base">
                  create my future self <ArrowRight className="h-4 w-4" />
                </Link>
                <button type="button" onClick={tryDemo} className="btn-ghost px-5 py-3.5 text-sm sm:text-base">
                  try demo
                </button>
                {profile ? (
                  <Link to="/dashboard" className="text-sm font-extrabold text-grape-deep underline decoration-2 underline-offset-4">
                    resume my journal
                  </Link>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-grape" /> No account needed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky" /> Stored in your browser
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-peach" /> About two minutes
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rotate-[-2deg]">
                <span className="hand text-xl text-ink-soft">same you, further along</span>
              </div>
              <PresentFutureComparison
                present={SAMPLE.avatar}
                future={SAMPLE.futureAvatar}
                presentLabel="Alex, today"
                futureLabel="Alex, imagined"
                compact
              />
              <p className="hand mt-4 text-center text-lg text-ink-soft">
                Alex, a curious CS grad student → an AI security researcher
              </p>
            </div>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section id="how-it-works" className="site-section">
          <div className="site-shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionLabel>how the journal works</SectionLabel>
                <h2 className="headline type-h2 mt-1 font-bold text-ink">
                  Four pages from <span className="ink-circle">today</span> to there.
                </h2>
              </div>
              <p className="max-w-sm text-sm font-semibold leading-relaxed text-ink-soft">
                No sign-up, no crystal ball. Just your words, turned into a character, a direction,
                and a set of small real steps.
              </p>
            </div>

            <ol className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="pointer-events-none absolute left-6 right-6 top-10 hidden border-t-2 border-dashed border-ink/15 lg:block" aria-hidden="true" />
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="paper-card relative flex flex-col gap-3 p-5"
                  style={{ rotate: index % 2 === 0 ? "-0.5deg" : "0.5deg" }}
                >
                  <div className="flex items-center justify-between">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink ${step.tone}`}>
                      {step.icon}
                    </span>
                    <span className="hand text-2xl text-ink-soft/60">0{index + 1}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-ink">{step.title}</h3>
                  <p className="text-sm font-semibold leading-relaxed text-ink-soft">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Doodle showcase ---------- */}
        <section id="doodle" className="site-section">
          <div className="site-shell grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative mx-auto w-full max-w-md">
              <div className="paper-card relative rotate-[-1deg] p-4 ruled-paper">
                <span className="tape -top-3 left-10" aria-hidden="true" />
                <div className="rounded-xl border border-ink/10 bg-white">
                  <PresentFutureComparison
                    present={SAMPLE.avatar}
                    future={SAMPLE.futureAvatar}
                    presentLabel="Present"
                    futureLabel="Future"
                    compact
                  />
                </div>
              </div>
              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="tag">curious</span>
                <span className="tag">analytical</span>
                <span className="tag">AI tinkerer</span>
              </div>
            </div>

            <div>
              <SectionLabel>your doodle, not a robot</SectionLabel>
              <h2 className="headline type-h2 mt-1 font-bold text-ink">
                A character that looks like it was drawn <span className="ink-underline">just for you</span>.
              </h2>
              <p className="mt-4 text-[1.02rem] font-semibold leading-relaxed text-ink-soft">
                No metallic androids, no generic 3D faces. Future Me turns your personality and
                interests into a structured doodle spec — glasses, hoodie, laptops, tiny shields,
                floating books — then sketches it as a warm, imperfect, hand-drawn character.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ["Personality → expression", "Curious, warm, focused or quietly confident.", "eye"],
                  ["Interests → accessories", "A laptop, a notebook, headphones, a lab badge.", "tech"],
                  ["Skills → side props", "Tiny tools and doodles that follow you around.", "design"],
                  ["Aspiration → aura", "The future version gains sparkles, papers and a calmer smile.", "spark"],
                ].map(([title, body, glyph]) => (
                  <div key={title} className="flex gap-3 rounded-2xl border border-ink/15 bg-white/70 p-3.5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink/70 bg-cream">
                      <DoodleGlyph name="stars" className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-ink">{title}</p>
                      <p className="mt-0.5 text-xs font-semibold leading-relaxed text-ink-soft">{body}</p>
                    </div>
                    <span className="sr-only">{glyph}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Feature trio ---------- */}
        <section className="site-section">
          <div className="site-shell grid gap-4 md:grid-cols-3">
            {[
              {
                icon: <MessageCircleHeart className="h-6 w-6" />,
                tone: "bg-lavender",
                title: "A future self that answers",
                body: "Ask what to focus on, which skill is missing, or which project to build. The reply knows your profile — and admits what it can't know.",
              },
              {
                icon: <Sparkles className="h-6 w-6" />,
                tone: "bg-sky",
                title: "Missions, not manifesting",
                body: "Small real-world tasks with clear done-criteria. XP arrives only when you confirm the work, and your doodle unlocks new details.",
              },
              {
                icon: <Lock className="h-6 w-6" />,
                tone: "bg-peach",
                title: "A digital shield",
                body: "Your profile lives in your browser. Toggle remote AI coaching, export your data, or delete everything in one honest click.",
              },
            ].map((feature, index) => (
              <article
                key={feature.title}
                className="sketch-card flex flex-col gap-3 p-5"
                style={{ rotate: index === 1 ? "0.6deg" : index === 2 ? "-0.4deg" : "-0.8deg" }}
              >
                <span className={`grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink ${feature.tone}`}>
                  {feature.icon}
                </span>
                <h3 className="text-lg font-extrabold text-ink">{feature.title}</h3>
                <p className="text-sm font-semibold leading-relaxed text-ink-soft">{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Final CTA ---------- */}
        <section className="site-section">
          <div className="site-shell">
            <div className="relative overflow-hidden rounded-[28px] border-2 border-ink bg-lavender px-6 py-10 sm:px-10">
              <div className="pointer-events-none absolute -right-8 -top-8 opacity-50" aria-hidden="true">
                <DoodleStar className="h-40 w-40" color="#FFF9F0" />
              </div>
              <div className="pointer-events-none absolute bottom-4 left-6 opacity-60" aria-hidden="true">
                <Sparkle className="h-6 w-6" color="#7C5CE0" />
              </div>
              <div className="relative max-w-2xl">
                <SectionLabel className="text-grape-deep">your present. your possibilities.</SectionLabel>
                <h2 className="headline mt-1 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-tight text-ink">
                  Open a fresh page. Meet the version of you that kept going.
                </h2>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-ink/75 sm:text-base">
                  Two minutes to sketch. A journal you can return to whenever motivation gets quiet.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/onboard" className="btn-ink px-6 py-3 text-sm">
                    create my future self <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button type="button" onClick={tryDemo} className="btn-ghost border-ink/40 px-5 py-3 text-sm">
                    explore Alex's demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
