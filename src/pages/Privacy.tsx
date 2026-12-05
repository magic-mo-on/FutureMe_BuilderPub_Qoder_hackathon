import { Link } from "react-router-dom";
import {
  ArrowRight,
  Download,
  EyeOff,
  FileLock2,
  KeyRound,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { AppHeader, SiteFooter, SiteHeader } from "@/components/layout";
import { PrivacyControls } from "@/components/PrivacyControls";
import { SectionLabel, Sticker } from "@/components/doodle/Decor";
import { useProfile } from "@/store/ProfileContext";

const POLICIES = [
  {
    icon: EyeOff,
    title: "Only what you type",
    body: "No automatic scraping, no background research, no social profiles pulled in. If it's in your journal, it's because you chose it.",
    tone: "bg-lavender",
  },
  {
    icon: FileLock2,
    title: "Résumés are read locally",
    body: "A résumé file is parsed in this browser tab. It is never uploaded, never stored on a server, and disappears when the tab closes.",
    tone: "bg-sky",
  },
  {
    icon: KeyRound,
    title: "AI keys stay server-side",
    body: "If remote coaching is used, the browser calls this site's own function route. No API key or secret is ever shipped to the page.",
    tone: "bg-peach",
  },
  {
    icon: Trash2,
    title: "Export or erase anytime",
    body: "One button downloads everything as JSON. Another deletes the profile, doodles, missions, XP and every chat message from this browser.",
    tone: "bg-rose",
  },
  {
    icon: ScanFace,
    title: "Honest about AI limits",
    body: "Doodles are illustrations, not likenesses. Skill levels are estimates, not assessments. Your future self is an imagined character, not a forecast.",
    tone: "bg-butter",
  },
  {
    icon: ShieldCheck,
    title: "Consent before remote AI",
    body: "Remote coaching is off by default. Turning it on sends only a short profile summary and your messages to this site's configured AI route.",
    tone: "bg-sage",
  },
];

export default function Privacy() {
  const { profile } = useProfile();

  return (
    <div className="min-h-dvh">
      {profile ? <AppHeader /> : <SiteHeader />}

      <main className="site-shell py-8 sm:py-10">
        <div className="mx-auto max-w-3xl text-center">
          <Sticker tone="sage">a journal you can trust</Sticker>
          <h1 className="headline mt-3 text-3xl font-bold text-ink sm:text-4xl">My Digital Shield</h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-semibold leading-relaxed text-ink-soft">
            Future Me works with the things you deliberately share — and nothing else. Here is
            exactly what happens to your words, your doodles and your résumé.
          </p>
        </div>

        <div className="mx-auto mt-6 grid max-w-4xl gap-3 sm:grid-cols-2">
          {POLICIES.map((policy, index) => {
            const Icon = policy.icon;
            return (
              <section
                key={policy.title}
                className="rounded-[20px] border-2 border-ink/20 bg-white p-4"
                style={{ rotate: index % 2 === 0 ? "-0.3deg" : "0.3deg" }}
              >
                <div className="flex items-start gap-3">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink/80 ${policy.tone}`}>
                    <Icon className="h-4.5 w-4.5 text-ink" />
                  </span>
                  <div>
                    <h2 className="text-sm font-extrabold text-ink">{policy.title}</h2>
                    <p className="mt-1 text-xs font-semibold leading-relaxed text-ink-soft">{policy.body}</p>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section className="mx-auto mt-6 max-w-4xl rounded-[20px] border-2 border-ink/20 bg-lavender/30 p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-grape-deep" />
            <h2 className="type-h3 font-extrabold text-ink">Where your data actually goes</h2>
          </div>
          <div className="mt-4 grid gap-2 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
            <FlowBox title="You type" body="Onboarding answers, missions, chat messages." />
            <ArrowRight className="mx-auto h-5 w-5 rotate-90 text-ink-soft sm:rotate-0" />
            <FlowBox title="This browser" body="Stored in localStorage. Doodles and missions are generated locally." />
            <ArrowRight className="mx-auto h-5 w-5 rotate-90 text-ink-soft sm:rotate-0" />
            <FlowBox
              title="Optional AI route"
              body="Only if you enable remote coaching: a short summary travels to this site's function, never an API key."
            />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-center text-xs font-semibold leading-relaxed text-ink-soft">
            There is no analytics script, no advertising pixel, and no account. Clearing your
            browser storage removes the journal entirely.
          </p>
        </section>

        {profile ? (
          <div className="mx-auto mt-8 max-w-4xl">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <SectionLabel>your controls</SectionLabel>
                <h2 className="headline text-2xl font-bold text-ink">Everything in one honest place.</h2>
              </div>
              <Link to="/dashboard" className="text-xs font-extrabold text-grape-deep underline decoration-2 underline-offset-2">
                Back to journal
              </Link>
            </div>
            <PrivacyControls />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Link to="/onboard?mode=edit" className="btn-ghost px-4 py-2 text-xs">
                Edit my answers
              </Link>
              <Link to="/dashboard/chat" className="btn-ghost px-4 py-2 text-xs">
                Review chat
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft">
                <Download className="h-3.5 w-3.5" /> Export is on the panel above
              </span>
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-8 max-w-xl rounded-[20px] border-2 border-dashed border-ink/25 bg-white/70 p-6 text-center">
            <p className="hand text-2xl text-grape-deep">No journal yet — no data collected.</p>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              Create your future self and these controls become yours, with everything visible and
              deletable.
            </p>
            <Link to="/onboard" className="btn-ink mt-4 px-5 py-2.5 text-sm">
              Create my future self <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        <p className="mx-auto mt-8 max-w-2xl text-center text-[0.7rem] font-semibold leading-relaxed text-ink-soft/80">
          Future Me is a playful, fictional journal. It is not a mental-health service, a career
          guarantee, a security assessment, or a prediction engine. For serious concerns, talk to a
          qualified professional.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}

function FlowBox({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border-2 border-ink/20 bg-white p-3">
      <p className="text-xs font-extrabold uppercase tracking-wider text-ink">{title}</p>
      <p className="mt-1 text-xs font-semibold leading-relaxed text-ink-soft">{body}</p>
    </div>
  );
}
