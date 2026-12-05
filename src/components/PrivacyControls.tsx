import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Download,
  Pencil,
  ShieldCheck,
  ShieldOff,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { useProfile } from "@/store/ProfileContext";
import { downloadProfile } from "@/lib/storage";

export function PrivacyControls() {
  const { profile, setRemoteAi, deleteProfile } = useProfile();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);

  if (!profile) return null;

  const rows: { label: string; value: string }[] = [
    { label: "Name", value: profile.name || "—" },
    { label: "Personality", value: profile.personality.join(", ") || "—" },
    { label: "Interests", value: profile.interests.join(", ") || "—" },
    { label: "Hobbies", value: profile.hobbies || "—" },
    { label: "Education / work", value: profile.education || "—" },
    { label: "Skills", value: profile.skills.join(", ") || "—" },
    { label: "Projects & experience", value: [profile.projects, profile.experience].filter(Boolean).join(" · ") || "—" },
    { label: "Aspiration", value: profile.aspirationTitle },
    { label: "3–5 year vision", value: profile.vision || "—" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <section className="paper-card p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-sage">
            <ShieldCheck className="h-5 w-5 text-ink" />
          </span>
          <div>
            <h2 className="type-h3 font-extrabold text-ink">What Future Me knows about you</h2>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              Exactly what you typed on the discovery pages — nothing scraped, inferred from the
              internet, or borrowed from your résumé after upload.
            </p>
          </div>
        </div>

        <dl className="mt-4 divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/15 bg-white">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-1 px-3.5 py-2.5 sm:grid-cols-[10rem_1fr]">
              <dt className="text-xs font-extrabold uppercase tracking-wide text-ink-soft">{row.label}</dt>
              <dd className="text-sm font-semibold text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/onboard?mode=edit" className="btn-ink px-4 py-2 text-sm">
            <Pencil className="h-4 w-4" /> Edit my profile
          </Link>
          <button
            type="button"
            className="btn-ghost px-4 py-2 text-sm"
            onClick={() => downloadProfile(profile)}
          >
            <Download className="h-4 w-4" /> Download a copy
          </button>
          <Link to="/dashboard/chat" className="btn-ghost px-4 py-2 text-sm">
            Review my chat
          </Link>
        </div>
      </section>

      <section className="paper-card p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="type-h3 font-extrabold text-ink">Remote AI coaching</h2>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-ink-soft">
              When enabled, a short summary of your profile and recent messages is sent to this
              site's server-side AI route to write chat replies. When disabled (the default),
              replies are composed entirely in your browser by the local doodle brain.
            </p>
            <ul className="mt-3 space-y-1.5 text-xs font-semibold text-ink-soft">
              <li>• Résumé files are never persisted — only text you paste is kept, locally.</li>
              <li>• No automatic internet scraping and no third-party analytics.</li>
              <li>• You can export or delete everything below, at any time.</li>
              <li>• Remote replies never receive an identifier beyond this profile summary.</li>
            </ul>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={profile.remoteAi}
            onClick={() => setRemoteAi(!profile.remoteAi)}
            className={`relative inline-flex h-9 w-[4.4rem] shrink-0 items-center rounded-full border-2 border-ink transition-colors ${
              profile.remoteAi ? "bg-grape" : "bg-white"
            }`}
          >
            <span
              className={`absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border-2 border-ink bg-white transition-all ${
                profile.remoteAi ? "left-[2.1rem]" : "left-1"
              }`}
            />
            <span className="sr-only">
              {profile.remoteAi ? "Disable remote AI coaching" : "Enable remote AI coaching"}
            </span>
          </button>
        </div>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1 text-xs font-bold text-ink-soft">
          {profile.remoteAi ? (
            <>
              <ShieldCheck className="h-3.5 w-3.5 text-grape-deep" /> Remote coaching is on — falls
              back to local if unavailable
            </>
          ) : (
            <>
              <ShieldOff className="h-3.5 w-3.5" /> Remote coaching is off — everything stays local
            </>
          )}
        </p>
      </section>

      <section className="rounded-[20px] border-2 border-destructive/40 bg-rose/20 p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-destructive/50 bg-white">
            <TriangleAlert className="h-5 w-5 text-destructive" />
          </span>
          <div className="flex-1">
            <h2 className="type-h3 font-extrabold text-ink">Delete my profile</h2>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-ink-soft">
              This removes your profile, doodles, missions, XP and every chat message from this
              browser immediately. There is no server copy to delete and no undo.
            </p>
            {confirming ? (
              <div className="mt-3 rounded-xl border-2 border-destructive/40 bg-white p-3">
                <p className="text-sm font-extrabold text-ink">
                  Delete everything? Your journal will be erased from this browser.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-destructive bg-destructive px-4 py-2 text-sm font-extrabold text-white"
                    onClick={() => {
                      deleteProfile();
                      navigate("/");
                    }}
                  >
                    <Trash2 className="h-4 w-4" /> Yes, delete it all
                  </button>
                  <button
                    type="button"
                    className="btn-ghost px-4 py-2 text-sm"
                    onClick={() => setConfirming(false)}
                  >
                    Keep my journal
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-destructive/60 px-4 py-2 text-sm font-extrabold text-destructive transition-colors hover:bg-destructive hover:text-white"
                onClick={() => setConfirming(true)}
              >
                <Trash2 className="h-4 w-4" /> Delete profile & chat history
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
