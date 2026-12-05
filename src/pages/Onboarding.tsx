import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  FolderUp,
  Loader2,
  Lock,
  Plus,
  ShieldCheck,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { SiteHeader } from "@/components/layout";
import { PersonalitySelector } from "@/components/onboarding/PersonalitySelector";
import { FuturePathCard } from "@/components/FuturePathCard";
import { DoodleStar, SectionLabel, Sticker } from "@/components/doodle/Decor";
import {
  ASPIRATIONS,
  aspirationById,
  INTEREST_OPTIONS,
  PERSONALITY_OPTIONS,
} from "@/lib/engine/content";
import type { Profile, ProfileDraft } from "@/lib/types";
import { useProfile } from "@/store/ProfileContext";

interface DraftState {
  name: string;
  personality: string[];
  interests: string[];
  hobbies: string;
  education: string;
  skills: string[];
  projects: string;
  experience: string;
  description: string;
  aspirationId: string;
  customAspiration: string;
  vision: string;
  resumeText: string;
  consent: boolean;
  remoteAi: boolean;
}

const STEP_LABELS = ["You", "Interests", "Today", "Future"];

const SKILL_SUGGESTIONS = [
  "Python",
  "Design",
  "Writing",
  "Research",
  "Data analysis",
  "Public speaking",
];

const RESUME_HINTS = [
  "python",
  "javascript",
  "typescript",
  "java",
  "sql",
  "machine learning",
  "research",
  "writing",
  "design",
  "data analysis",
  "cryptography",
  "security",
  "public speaking",
  "project management",
];

const EMPTY_DRAFT: DraftState = {
  name: "",
  personality: [],
  interests: [],
  hobbies: "",
  education: "",
  skills: [],
  projects: "",
  experience: "",
  description: "",
  aspirationId: "",
  customAspiration: "",
  vision: "",
  resumeText: "",
  consent: false,
  remoteAi: false,
};

function draftFromProfile(profile: Profile): DraftState {
  return {
    name: profile.name,
    personality: profile.personality,
    interests: profile.interests,
    hobbies: profile.hobbies,
    education: profile.education,
    skills: profile.skills,
    projects: profile.projects,
    experience: profile.experience,
    description: profile.description,
    aspirationId: profile.aspirationId,
    customAspiration: profile.aspirationId === "custom" ? profile.aspirationTitle : "",
    vision: profile.vision,
    resumeText: "",
    consent: true,
    remoteAi: profile.remoteAi,
  };
}

function extractSkills(text: string): string[] {
  const lower = text.toLowerCase();
  const found = RESUME_HINTS.filter((hint) => lower.includes(hint)).map((hint) => {
    if (hint === "machine learning") return "Machine learning";
    return hint.replace(/\b\w/g, (char) => char.toUpperCase());
  });
  return found;
}

export default function Onboarding() {
  const { profile, startProfile, rebuildProfile } = useProfile();
  const [searchParams] = useSearchParams();
  const editing = searchParams.get("mode") === "edit" && !!profile;
  const returnTo = searchParams.get("return") === "avatar" ? "/avatar" : "/dashboard";
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [fileNote, setFileNote] = useState("");
  const [customTrait, setCustomTrait] = useState("");
  const [customInterest, setCustomInterest] = useState("");
  const [skillInput, setSkillInput] = useState("");

  const [draft, setDraft] = useState<DraftState>(EMPTY_DRAFT);
  const hydrated = useRef(false);
  const mounted = useRef(false);

  useLayoutEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step]);

  useEffect(() => {
    if (!editing || !profile || hydrated.current) return;
    hydrated.current = true;
    setDraft(draftFromProfile(profile));
  }, [editing, profile]);

  const set = <K extends keyof DraftState>(key: K, value: DraftState[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const toggleFrom = (key: "personality" | "interests", label: string) => {
    setDraft((current) => {
      const list = current[key];
      return {
        ...current,
        [key]: list.includes(label)
          ? list.filter((entry) => entry !== label)
          : [...list, label],
      };
    });
  };

  const addCustom = (key: "personality" | "interests", value: string) => {
    const trimmed = value.trim().slice(0, 30);
    if (!trimmed) return;
    setDraft((current) => {
      if (current[key].some((entry) => entry.toLowerCase() === trimmed.toLowerCase())) {
        return current;
      }
      return { ...current, [key]: [...current[key], trimmed] };
    });
  };

  const addSkill = (value: string) => {
    const trimmed = value.trim().slice(0, 40);
    if (!trimmed) return;
    setDraft((current) =>
      current.skills.some((skill) => skill.toLowerCase() === trimmed.toLowerCase())
        ? current
        : { ...current, skills: [...current.skills, trimmed] },
    );
    setSkillInput("");
  };

  const aspirationTitle = useMemo(() => {
    if (draft.aspirationId === "custom") return draft.customAspiration.trim() || "Your own path";
    return draft.aspirationId ? aspirationById(draft.aspirationId).title : "";
  }, [draft.aspirationId, draft.customAspiration]);

  const canFinish = Boolean(draft.aspirationId && draft.consent);

  const handleResumeFile = async (file: File | undefined) => {
    if (!file) return;
    setFileNote("");
    if (/\.(txt|md|rtf)$/i.test(file.name)) {
      const text = await file.text();
      set("resumeText", text.slice(0, 8000));
      setFileNote(`Read “${file.name}” locally. Nothing was uploaded.`);
    } else if (/\.pdf$/i.test(file.name)) {
      setFileNote(
        "PDFs can't be parsed reliably in the browser here — paste the text from your résumé instead. The file was not uploaded.",
      );
    } else {
      setFileNote("Use a .txt or .md file, or paste your résumé text below.");
    }
  };

  const finish = () => {
    const fullDraft: ProfileDraft = {
      name: draft.name.trim() || "You",
      personality: draft.personality,
      interests: draft.interests,
      hobbies: draft.hobbies.trim(),
      education: draft.education.trim(),
      skills: draft.skills,
      projects: draft.projects.trim(),
      experience: draft.experience.trim(),
      description: draft.description.trim(),
      aspirationId: draft.aspirationId || "custom",
      aspirationTitle,
      vision: draft.vision.trim(),
    };
    if (editing) {
      rebuildProfile(fullDraft);
      navigate(returnTo);
      return;
    }
    startProfile(fullDraft, { remoteAi: draft.remoteAi });
    setGenerating(true);
    window.setTimeout(() => navigate("/avatar"), 1500);
  };

  const goToStep = (index: number) => setStep(index);

  const next = () => {
    if (step < 3) goToStep(step + 1);
    else if (canFinish) finish();
  };

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      {generating ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-cream/95 backdrop-blur-sm">
          <div className="flex max-w-sm flex-col items-center text-center">
            <div className="relative">
              <DoodleStar className="h-24 w-24 wiggle" color="#E8DFFF" />
              <Wand2 className="absolute inset-0 m-auto h-9 w-9 text-grape-deep" />
            </div>
            <p className="headline mt-6 text-2xl font-bold text-ink">Sketching your character…</p>
            <p className="mt-2 text-sm font-semibold text-ink-soft">
              Reading your traits, choosing an outfit, hiding a few doodles in the margins.
            </p>
            <Loader2 className="mt-5 h-5 w-5 animate-spin text-grape-deep" />
          </div>
        </div>
      ) : null}

      <main className="site-shell max-w-4xl py-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel>{editing ? "re-drawing the journal" : "page two · discover yourself"}</SectionLabel>
            <h1 className="headline mt-1 text-3xl font-bold text-ink sm:text-4xl">
              {editing ? "Update your answers." : "Tell me about the you that exists today."}
            </h1>
          </div>
          <p className="max-w-xs text-xs font-semibold leading-relaxed text-ink-soft">
            Nothing here is mandatory except the last consent box. Skip anything that doesn't fit.
          </p>
        </div>

        {/* progress */}
        <ol className="mb-7 flex items-center gap-1.5 sm:gap-3" aria-label="Onboarding progress">
          {STEP_LABELS.map((label, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <li key={label} className="flex flex-1 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => goToStep(index)}
                  aria-current={active ? "step" : undefined}
                  className={`flex w-full items-center gap-2 rounded-full border-2 px-2 py-1.5 text-left transition-colors sm:px-3 ${
                    active
                      ? "border-ink bg-lavender"
                      : done
                        ? "border-ink/25 bg-white"
                        : "border-ink/15 bg-white/60"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 text-[0.65rem] font-extrabold ${
                      done
                        ? "border-ink bg-ink text-cream"
                        : active
                          ? "border-ink bg-white text-ink"
                          : "border-ink/25 text-ink-soft"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : index + 1}
                  </span>
                  <span className={`truncate text-xs font-extrabold ${active ? "text-ink" : "text-ink-soft"}`}>
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="paper-card relative p-5 sm:p-7">
          <span className="tape -top-3 right-10 rotate-6" aria-hidden="true" />

          {step === 0 ? (
            <section>
              <Sticker tone="lavender">chapter one · the basics</Sticker>
              <h2 className="headline mt-3 text-2xl font-bold text-ink">First, a name and a few true adjectives.</h2>
              <p className="mt-1.5 text-sm font-semibold text-ink-soft">
                Your future self will use the name. The traits shape the face, the outfit, and the
                accessories in your doodle.
              </p>

              <div className="mt-5 grid gap-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    What should your future self call you?
                  </label>
                  <input
                    id="name"
                    className="field"
                    placeholder="Alex, Sam, or a nickname"
                    maxLength={40}
                    value={draft.name}
                    onChange={(event) => set("name", event.target.value)}
                  />
                </div>

                <div>
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    Personality — pick as many as feel true
                  </p>
                  <PersonalitySelector
                    options={PERSONALITY_OPTIONS}
                    selected={draft.personality}
                    onToggle={(label) => toggleFrom("personality", label)}
                    custom={customTrait}
                    onCustomChange={setCustomTrait}
                    onAddCustom={() => {
                      addCustom("personality", customTrait);
                      setCustomTrait("");
                    }}
                    customPlaceholder="A trait in your own words"
                  />
                </div>
              </div>
            </section>
          ) : null}

          {step === 1 ? (
            <section>
              <Sticker tone="sky">chapter two · what pulls you</Sticker>
              <h2 className="headline mt-3 text-2xl font-bold text-ink">What keeps your attention?</h2>
              <p className="mt-1.5 text-sm font-semibold text-ink-soft">
                Interests become the doodles floating around you. Hobbies help your future self
                sound like a person, not a brochure.
              </p>

              <div className="mt-5 grid gap-5">
                <div>
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    Interests
                  </p>
                  <PersonalitySelector
                    options={INTEREST_OPTIONS}
                    selected={draft.interests}
                    onToggle={(label) => toggleFrom("interests", label)}
                    custom={customInterest}
                    onCustomChange={setCustomInterest}
                    onAddCustom={() => {
                      addCustom("interests", customInterest);
                      setCustomInterest("");
                    }}
                    customPlaceholder="An interest nobody listed"
                  />
                </div>

                <div>
                  <label htmlFor="hobbies" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    Hobbies, in your own words
                  </label>
                  <textarea
                    id="hobbies"
                    className="field min-h-24 resize-y"
                    placeholder="Reading sci-fi, climbing badly but happily, sketching interfaces…"
                    maxLength={400}
                    value={draft.hobbies}
                    onChange={(event) => set("hobbies", event.target.value)}
                  />
                </div>
              </div>
            </section>
          ) : null}

          {step === 2 ? (
            <section>
              <Sticker tone="peach">chapter three · today's version</Sticker>
              <h2 className="headline mt-3 text-2xl font-bold text-ink">Where are you starting from?</h2>
              <p className="mt-1.5 text-sm font-semibold text-ink-soft">
                A rough sketch is enough. This feeds the skill comparison and the missions — it is
                never treated as a verified assessment.
              </p>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="education" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    Current education or occupation
                  </label>
                  <input
                    id="education"
                    className="field"
                    placeholder="Master's student in AI & Security, or Product designer at…"
                    maxLength={140}
                    value={draft.education}
                    onChange={(event) => set("education", event.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-ink-soft">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {draft.skills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        className="chip"
                        data-selected="true"
                        onClick={() => set("skills", draft.skills.filter((entry) => entry !== skill))}
                      >
                        {skill} <X className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    <input
                      className="field"
                      placeholder="Add a skill and press Enter"
                      maxLength={40}
                      value={skillInput}
                      onChange={(event) => setSkillInput(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addSkill(skillInput);
                        }
                      }}
                    />
                    <button type="button" className="btn-ghost shrink-0 px-4 py-2.5 text-sm" onClick={() => addSkill(skillInput)}>
                      <Plus className="h-4 w-4" /> Add
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SKILL_SUGGESTIONS.filter((suggestion) => !draft.skills.includes(suggestion)).map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        className="rounded-full border border-ink/15 bg-white px-2.5 py-1 text-xs font-bold text-ink-soft hover:border-ink/50 hover:text-ink"
                        onClick={() => addSkill(suggestion)}
                      >
                        + {suggestion}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="projects" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    Projects you're proud of
                  </label>
                  <textarea
                    id="projects"
                    className="field min-h-24 resize-y"
                    placeholder="A quiz app for classmates, a small research notebook…"
                    maxLength={700}
                    value={draft.projects}
                    onChange={(event) => set("projects", event.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="experience" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    Experience, briefly
                  </label>
                  <textarea
                    id="experience"
                    className="field min-h-24 resize-y"
                    placeholder="Part-time IT support, a research assistant term…"
                    maxLength={700}
                    value={draft.experience}
                    onChange={(event) => set("experience", event.target.value)}
                  />
                </div>

                <div className="sm:col-span-2 rounded-2xl border border-dashed border-ink/25 bg-cream/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                      <FileText className="h-4 w-4" /> Résumé (optional)
                    </p>
                    <label className="btn-ghost cursor-pointer px-3 py-1.5 text-xs">
                      <FolderUp className="h-3.5 w-3.5" /> Choose a file
                      <input
                        type="file"
                        accept=".txt,.md,.rtf,.pdf"
                        className="sr-only"
                        onChange={(event) => {
                          void handleResumeFile(event.target.files?.[0]);
                          event.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-ink-soft">
                    Parsed in your browser only. Files are never uploaded or kept after this tab closes.
                  </p>
                  <textarea
                    className="field mt-3 min-h-24 resize-y text-sm"
                    placeholder="Paste résumé text here if you'd like. Your future self will only use the parts you also select as skills."
                    maxLength={8000}
                    value={draft.resumeText}
                    onChange={(event) => set("resumeText", event.target.value)}
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      className="btn-ghost px-3 py-1.5 text-xs"
                      disabled={!draft.resumeText.trim()}
                      onClick={() => {
                        const found = extractSkills(draft.resumeText);
                        if (found.length === 0) {
                          setFileNote("No familiar skills detected — add them manually above.");
                          return;
                        }
                        setDraft((current) => {
                          const merged = Array.from(new Set([...current.skills, ...found]));
                          return { ...current, skills: merged };
                        });
                        setFileNote(`Pulled ${found.length} skill${found.length === 1 ? "" : "s"} from your résumé text.`);
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Pull skills from text
                    </button>
                    {fileNote ? <p className="text-xs font-bold text-grape-deep">{fileNote}</p> : null}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="description" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    Anything else your future self should know?
                  </label>
                  <textarea
                    id="description"
                    className="field min-h-20 resize-y"
                    placeholder="A sentence about how you think, what you avoid, what you're quietly proud of."
                    maxLength={500}
                    value={draft.description}
                    onChange={(event) => set("description", event.target.value)}
                  />
                </div>
              </div>
            </section>
          ) : null}

          {step === 3 ? (
            <section>
              <Sticker tone="butter">chapter four · the direction</Sticker>
              <h2 className="headline mt-3 text-2xl font-bold text-ink">Who do you want to become?</h2>
              <p className="mt-1.5 text-sm font-semibold text-ink-soft">
                This is an aspiration, not a prediction. Choose a starting direction — you can
                change it later without losing your notes.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ASPIRATIONS.map((aspiration, index) => (
                  <FuturePathCard
                    key={aspiration.id}
                    aspiration={aspiration}
                    selected={draft.aspirationId === aspiration.id}
                    onSelect={() => set("aspirationId", aspiration.id)}
                    index={index}
                  />
                ))}
              </div>

              {draft.aspirationId === "custom" ? (
                <div className="mt-4">
                  <label htmlFor="custom-aspiration" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                    Name your own future identity
                  </label>
                  <input
                    id="custom-aspiration"
                    className="field"
                    placeholder="e.g. A calm solo founder, a science illustrator…"
                    maxLength={60}
                    value={draft.customAspiration}
                    onChange={(event) => set("customAspiration", event.target.value)}
                  />
                </div>
              ) : null}

              <div className="mt-5">
                <label htmlFor="vision" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                  Where do you imagine yourself in 3–5 years? (optional)
                </label>
                <textarea
                  id="vision"
                  className="field min-h-24 resize-y"
                  placeholder="In 3–5 years I want to…"
                  maxLength={600}
                  value={draft.vision}
                  onChange={(event) => set("vision", event.target.value)}
                />
              </div>

              <div className="mt-5 space-y-3 rounded-2xl border-2 border-ink/20 bg-white p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-[#7C5CE0]"
                    checked={draft.consent}
                    onChange={(event) => set("consent", event.target.checked)}
                  />
                  <span className="text-sm font-semibold leading-relaxed text-ink">
                    <span className="font-extrabold">I understand and agree:</span> my answers are used
                    to generate doodles, missions and coaching replies, and are stored only in this
                    browser.
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-cream/70 p-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-[#7C5CE0]"
                    checked={draft.remoteAi}
                    onChange={(event) => set("remoteAi", event.target.checked)}
                  />
                  <span className="text-sm font-semibold leading-relaxed text-ink-soft">
                    <span className="font-extrabold text-ink">Optional — allow remote AI coaching.</span>{" "}
                    If this site has an AI service configured, a short profile summary may be sent to
                    write chat replies. Off by default; the journal works fully without it.
                  </span>
                </label>
                <p className="flex items-start gap-1.5 text-xs font-semibold text-ink-soft">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  You can change both settings, export your data, or delete everything on the My
                  Digital Shield page.
                </p>
              </div>
            </section>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
            <button
              type="button"
              className="btn-ghost px-4 py-2.5 text-sm"
              onClick={() => (step === 0 ? navigate(editing ? "/dashboard" : "/") : goToStep(step - 1))}
            >
              <ArrowLeft className="h-4 w-4" /> {step === 0 ? "Back" : "Previous"}
            </button>

            <div className="flex items-center gap-3">
              {step === 3 ? (
                <p className="hidden items-center gap-1.5 text-xs font-bold text-ink-soft sm:flex">
                  <ShieldCheck className="h-4 w-4 text-grape-deep" /> Stays in your browser
                </p>
              ) : (
                <span className="text-xs font-bold text-ink-soft">Step {step + 1} of 4</span>
              )}
              {step < 3 ? (
                <button type="button" className="btn-ink px-5 py-2.5 text-sm" onClick={next}>
                  Continue <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-grape px-5 py-2.5 text-sm disabled:opacity-40"
                  disabled={!canFinish}
                  onClick={finish}
                >
                  {editing ? "Rebuild my journal" : "Sketch my character"}
                  <Sparkles className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <p className="hand mt-4 text-center text-lg text-ink-soft">
          {editing
            ? "Rebuilding re-draws your doodles and path. Chat history is kept."
            : "You can edit every answer later from My Digital Shield."}
        </p>
      </main>
    </div>
  );
}
