import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Brand } from "@/components/layout";
import { FuturePathCard } from "@/components/FuturePathCard";
import { DoodleAvatar } from "@/components/doodle/DoodleAvatar";
import { SectionLabel, Sticker, Tape } from "@/components/doodle/Decor";
import { ASPIRATIONS, aspirationById } from "@/lib/engine/content";
import { generateDoodleAvatar } from "@/lib/engine";
import { useProfile } from "@/store/ProfileContext";

export default function FuturePath() {
  const { profile, chooseAspiration, ready } = useProfile();
  const navigate = useNavigate();

  const [aspirationId, setAspirationId] = useState(profile?.aspirationId || "ai-security-researcher");
  const [customTitle, setCustomTitle] = useState(
    profile?.aspirationId === "custom" ? profile.aspirationTitle : "",
  );
  const [vision, setVision] = useState(profile?.vision ?? "");

  if (!ready) return null;
  if (!profile) return <Navigate to="/onboard" replace />;

  const title =
    aspirationId === "custom"
      ? customTitle.trim() || "Your own path"
      : aspirationById(aspirationId).title;

  const confirm = () => {
    chooseAspiration(aspirationId, title, vision.trim());
    navigate("/future-reveal");
  };

  return (
    <div className="min-h-dvh">
      <header className="border-b border-ink/10 bg-cream/85">
        <div className="site-shell flex h-16 items-center justify-between">
          <Brand />
          <span className="rounded-full border border-ink/20 bg-white px-3 py-1 text-xs font-extrabold text-ink-soft">
            Step 3 of 4 · The direction
          </span>
        </div>
      </header>

      <main className="site-shell max-w-6xl py-8 sm:py-10">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <SectionLabel>page four · choose a direction</SectionLabel>
            <h1 className="headline mt-1 text-3xl font-bold text-ink sm:text-4xl">
              Who are you becoming?
            </h1>
            <p className="mt-2 max-w-2xl text-sm font-semibold leading-relaxed text-ink-soft">
              Pick the identity you want to sketch first. This shapes your future doodle, the skills
              worth comparing, and the missions that earn XP. Change it any time — progress on a
              different path starts fresh.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {ASPIRATIONS.map((aspiration, index) => (
                <FuturePathCard
                  key={aspiration.id}
                  aspiration={aspiration}
                  selected={aspirationId === aspiration.id}
                  onSelect={() => setAspirationId(aspiration.id)}
                  index={index}
                />
              ))}
            </div>

            {aspirationId === "custom" ? (
              <div className="mt-4">
                <label htmlFor="path-title" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                  Your path, in a few words
                </label>
                <input
                  id="path-title"
                  className="field"
                  placeholder="e.g. A calm solo founder, a science illustrator…"
                  maxLength={60}
                  value={customTitle}
                  onChange={(event) => setCustomTitle(event.target.value)}
                />
              </div>
            ) : null}

            <div className="mt-5">
              <label htmlFor="path-vision" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                A sentence about the 3–5 year version (optional)
              </label>
              <textarea
                id="path-vision"
                className="field min-h-24 resize-y"
                placeholder="I want to be the kind of person who…"
                maxLength={600}
                value={vision}
                onChange={(event) => setVision(event.target.value)}
              />
              <p className="mt-1.5 text-xs font-semibold text-ink-soft">
                This is an aspiration for a fictional future self, not a forecast or a promise.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button type="button" className="btn-ghost px-4 py-2.5 text-sm" onClick={() => navigate("/avatar")}>
                <ArrowLeft className="h-4 w-4" /> Back to my doodle
              </button>
              <button type="button" className="btn-grape px-5 py-2.5 text-sm" onClick={confirm}>
                Meet my future self <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="paper-card relative p-3">
              <Tape className="-top-3 left-1/2 -translate-x-1/2" />
              <div className="overflow-hidden rounded-xl border border-ink/10 bg-white">
                <DoodleAvatar spec={generateDoodleAvatar(profile)} className="h-auto w-full" title="Present you" />
              </div>
              <div className="px-1 pt-2">
                <p className="hand text-lg text-grape-deep">today, doodled</p>
                <p className="text-sm font-extrabold text-ink">{profile.name || "You"}</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border-2 border-dashed border-ink/25 bg-white/70 p-4">
              <Sticker tone="butter" className="scale-90">next page</Sticker>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">
                Your chosen direction becomes{" "}
                <span className="font-extrabold text-ink">{title}</span> — an imagined future self
                with a slightly different doodle, a set of skill targets, and six real missions.
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-grape-deep">
                <Sparkles className="h-3.5 w-3.5" /> No wizardry, just a direction.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
