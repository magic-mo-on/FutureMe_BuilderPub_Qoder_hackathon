import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, SkipForward } from "lucide-react";
import { Brand } from "@/components/layout";
import { DoodleAvatar } from "@/components/doodle/DoodleAvatar";
import { DoodleStar, SectionLabel, Sparkle, Sticker, Tape } from "@/components/doodle/Decor";
import { generateDoodleAvatar, generateFutureAvatar } from "@/lib/engine";
import { useProfile } from "@/store/ProfileContext";

const DRAW_LINES = [
  "Sharpening the pencil…",
  "Adding a few years of practice…",
  "Trading the hoodie for something braver…",
  "Hiding one more doodle in the margin…",
];

export default function FutureReveal() {
  const { profile, ready } = useProfile();
  const [revealed, setRevealed] = useState(false);
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (!profile) return;
    const lineTimer = window.setInterval(() => setLine((value) => (value + 1) % DRAW_LINES.length), 700);
    const revealTimer = window.setTimeout(() => setRevealed(true), 2500);
    return () => {
      window.clearInterval(lineTimer);
      window.clearTimeout(revealTimer);
    };
  }, [profile]);

  if (!ready) return null;
  if (!profile) return <Navigate to="/future-path" replace />;

  const present = generateDoodleAvatar(profile);
  const future = generateFutureAvatar(profile);
  const firstName = profile.name.trim().split(/\s+/)[0] || "you";

  return (
    <div className="min-h-dvh overflow-hidden">
      <header className="border-b border-ink/10 bg-cream/85">
        <div className="site-shell flex h-16 items-center justify-between">
          <Brand />
          <span className="rounded-full border border-ink/20 bg-white px-3 py-1 text-xs font-extrabold text-ink-soft">
            Step 4 of 4 · The reveal
          </span>
        </div>
      </header>

      <main className="site-shell relative max-w-4xl py-8 sm:py-10">
        <div className="text-center">
          <SectionLabel>page five · an imagined future</SectionLabel>
          <h1 className="headline mt-1 text-3xl font-bold text-ink sm:text-4xl">
            {revealed ? `Hello, ${firstName}. I've been expecting you.` : "Turning the page…"}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm font-semibold leading-relaxed text-ink-soft">
            {revealed
              ? "This is a fictional sketch of who you could become if you keep choosing the work. Not a prediction. Not a memory. A direction."
              : "Your future self is being drawn from the direction you chose."}
          </p>
        </div>

        <div className="relative mx-auto mt-6 max-w-3xl">
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.div
                key="drawing"
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="paper-card relative mx-auto max-w-md p-4"
              >
                <Tape className="-top-3 left-1/2 -translate-x-1/2" />
                <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-white">
                  <DoodleAvatar spec={present} className="h-auto w-full opacity-80" title="Present you, being redrawn" />
                  <motion.div
                    className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-grape/35 to-transparent"
                    animate={{ y: ["0%", "560%", "0%"] }}
                    transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity }}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 grid place-items-center bg-cream/30">
                    <span className="rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-extrabold text-ink shadow-[3px_3px_0_rgba(40,35,51,0.15)]">
                      {DRAW_LINES[line]}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-ghost mt-4 w-full px-4 py-2 text-xs"
                  onClick={() => setRevealed(true)}
                >
                  <SkipForward className="h-3.5 w-3.5" /> Skip the ceremony
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="revealed"
                initial={{ opacity: 0, scale: 0.92, rotate: -1.5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 90, damping: 13 }}
                className="relative"
              >
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <Sparkle className="absolute left-2 top-6 h-6 w-6 text-grape" />
                  <Sparkle className="absolute right-4 top-20 h-4 w-4 text-peach" />
                  <DoodleStar className="absolute -left-4 bottom-24 h-10 w-10" color="#E8DFFF" />
                  <DoodleStar className="absolute -right-3 bottom-10 h-8 w-8" />
                </div>

                <div className="paper-card relative mx-auto max-w-3xl p-4 sm:p-6">
                  <Tape className="-top-3 left-10 -rotate-6" />
                  <Tape className="-top-3 right-12 rotate-3" />

                  <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                    <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-gradient-to-b from-white to-lavender/40">
                      <DoodleAvatar spec={future} className="h-auto w-full" title={`Imagined future ${profile.name}`} />
                      <span className="absolute bottom-2 left-2 rounded-full border-2 border-ink bg-butter px-2.5 py-0.5 text-[0.62rem] font-extrabold uppercase tracking-wider text-ink">
                        imagined future · doodled
                      </span>
                    </div>

                    <div>
                      <Sticker tone="lavender">future you</Sticker>
                      <h2 className="headline mt-3 text-2xl font-bold text-ink sm:text-3xl">
                        {profile.future.title}
                      </h2>
                      <p className="hand text-lg text-grape-deep">{profile.future.subtitle}</p>
                      <p className="mt-3 text-sm font-semibold leading-relaxed text-ink-soft">
                        {profile.future.bio.split("\n\n")[1] ?? profile.future.bio.split("\n\n")[0]}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {profile.future.traits.slice(0, 6).map((trait) => (
                          <span key={trait} className="tag">
                            {trait}
                          </span>
                        ))}
                      </div>

                      <blockquote className="mt-4 border-l-4 border-grape pl-3 text-sm font-bold italic text-ink">
                        “{profile.future.motto}”
                      </blockquote>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-ink/10 pt-5">
                    <Link to="/dashboard/chat" className="btn-grape px-5 py-2.5 text-sm">
                      Talk to my future self <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link to="/dashboard" className="btn-ghost px-4 py-2.5 text-sm">
                      Open my journal
                    </Link>
                    <button
                      type="button"
                      className="text-xs font-extrabold text-ink-soft underline decoration-2 underline-offset-2 hover:text-ink"
                      onClick={() => setRevealed(false)}
                    >
                      Watch it again
                    </button>
                  </div>
                </div>

                <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-1.5 px-2 text-center text-[0.7rem] font-semibold leading-relaxed text-ink-soft">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Future Me is an imagined character built from your profile. It will never claim to
                  remember events that haven't happened or to know the future.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
