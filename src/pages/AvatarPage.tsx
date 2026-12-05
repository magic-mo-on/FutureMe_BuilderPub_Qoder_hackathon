import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Pencil, RefreshCcw, Sparkles } from "lucide-react";
import { DoodleAvatar } from "@/components/doodle/DoodleAvatar";
import { SquiggleArrow, SectionLabel, Sticker, Tape } from "@/components/doodle/Decor";
import { Brand } from "@/components/layout";
import { generateDoodleAvatar } from "@/lib/engine";
import { useProfile } from "@/store/ProfileContext";

export default function AvatarPage() {
  const { profile, regenerateAvatar, ready } = useProfile();
  const navigate = useNavigate();

  if (!ready) return null;
  if (!profile) return <Navigate to="/onboard" replace />;

  const avatar = generateDoodleAvatar(profile);
  const traits = profile.personality.length ? profile.personality : ["curious"];
  const interests = profile.interests.length ? profile.interests : ["a few surprises"];

  return (
    <div className="min-h-dvh">
      <header className="border-b border-ink/10 bg-cream/85">
        <div className="site-shell flex h-16 items-center justify-between">
          <Brand />
          <span className="rounded-full border border-ink/20 bg-white px-3 py-1 text-xs font-extrabold text-ink-soft">
            Step 2 of 4 · Your doodle
          </span>
        </div>
      </header>

      <main className="site-shell max-w-4xl py-8 sm:py-12">
        <div className="text-center">
          <SectionLabel>page three · the character sheet</SectionLabel>
          <h1 className="headline mx-auto mt-1 max-w-2xl text-3xl font-bold text-ink sm:text-4xl">
            Meet the doodle version of you, {profile.name.split(/\s+/)[0] || "friend"}.
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm font-semibold leading-relaxed text-ink-soft">
            Not a photo, not a robot — a hand-drawn character built from your traits, interests and
            the little things you keep near you. Redraw as many times as you like.
          </p>
        </div>

        <div className="relative mx-auto mt-7 max-w-2xl">
          <motion.div
            key={profile.avatarSeed}
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="paper-card relative p-4 sm:p-5"
          >
            <Tape className="-top-3 left-10 -rotate-6" />
            <Tape className="-top-3 right-12 rotate-3" />

            <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
              <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-gradient-to-b from-white to-cream">
                <DoodleAvatar spec={avatar} className="h-auto w-full" title={`Doodle of ${profile.name}`} />
                <span className="absolute bottom-2 right-2 rounded-full border-2 border-ink bg-butter px-2.5 py-0.5 text-[0.62rem] font-extrabold uppercase tracking-wider text-ink">
                  present you · doodled
                </span>
              </div>

              <div>
                <p className="hand text-xl text-grape-deep">character notes</p>
                <h2 className="headline text-2xl font-bold text-ink">{profile.avatar.characterName}</h2>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">
                  {profile.description ||
                    "They look like someone who reads the fine print, keeps three tabs open, and doodles in the margins of everything."}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {traits.slice(0, 5).map((trait) => (
                    <span key={trait} className="tag">
                      {trait}
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {interests.slice(0, 4).map((interest) => (
                    <span key={interest} className="rounded-full bg-lavender/70 px-2.5 py-1 text-[0.7rem] font-extrabold text-ink/80">
                      {interest}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs font-bold text-ink-soft">
                  <Sparkles className="h-4 w-4 text-grape-deep" />
                  Doodles evolve as you complete real missions.
                </div>
              </div>
            </div>
          </motion.div>

          <div className="pointer-events-none absolute -right-6 top-1/2 hidden h-20 w-24 text-ink sm:block" aria-hidden="true">
            <SquiggleArrow className="h-full w-full rotate-6" />
          </div>
          <p className="hand absolute -right-16 top-[3.2rem] hidden rotate-6 text-base text-ink-soft lg:block">
            that's you!
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button type="button" className="btn-ghost px-4 py-2.5 text-sm" onClick={regenerateAvatar}>
            <RefreshCcw className="h-4 w-4" /> Redraw a variation
          </button>
          <Link to="/onboard?mode=edit&return=avatar" className="btn-ghost px-4 py-2.5 text-sm">
            <Pencil className="h-4 w-4" /> Edit my answers
          </Link>
          <button type="button" className="btn-grape px-5 py-2.5 text-sm" onClick={() => navigate("/future-path")}>
            THIS IS ME! <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto mt-6 flex max-w-lg items-start gap-2 rounded-2xl border border-dashed border-ink/20 bg-white/60 p-3 text-xs font-semibold leading-relaxed text-ink-soft">
          <Sticker tone="lavender" className="shrink-0 scale-90">honest note</Sticker>
          This drawing is a playful sketch based on what you told me. It is not a likeness, a
          prediction, or an assessment — just a character to grow alongside.
        </div>
      </main>
    </div>
  );
}
