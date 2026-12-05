import { NavLink, Link } from "react-router-dom";
import { Menu, ShieldCheck, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { useProfile } from "@/store/ProfileContext";
import { DoodleAvatar } from "@/components/doodle/DoodleAvatar";
import { generateDoodleAvatar } from "@/lib/engine";
import { levelForXp } from "@/lib/types";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="Future Me home">
      <span className="grid h-10 w-10 -rotate-3 place-items-center rounded-[13px] border-2 border-ink bg-lavender transition-transform duration-200 group-hover:rotate-3">
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <circle cx="11" cy="14" r="1.7" fill="#282333" />
          <circle cx="21" cy="14" r="1.7" fill="#282333" />
          <path d="M11 20q5 4 10 0" fill="none" stroke="#282333" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M25 5l1.3 3.7L30 10l-3.7 1.3L25 15l-1.3-3.7L20 10l3.7-1.3z" fill="#FFE9AE" stroke="#282333" strokeWidth="1.1" />
        </svg>
      </span>
      {!compact ? (
        <span className="hand text-[1.65rem] font-bold leading-none text-ink">
          future me<span className="text-grape-deep">.</span>
        </span>
      ) : null}
    </Link>
  );
}

export function SiteHeader() {
  const { profile } = useProfile();
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/85 backdrop-blur-md">
      <div className="site-shell flex h-16 items-center justify-between">
        <Brand />
        <nav className="hidden items-center gap-7 text-sm font-bold text-ink-soft md:flex">
          <a className="transition-colors hover:text-ink" href="/#how-it-works">
            How it works
          </a>
          <a className="transition-colors hover:text-ink" href="/#doodle">
            Your doodle
          </a>
          <Link className="transition-colors hover:text-ink" to="/privacy">
            Privacy
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {profile ? (
            <Link className="btn-ink px-4 py-2 text-sm" to="/dashboard">
              My journal
            </Link>
          ) : (
            <Link className="btn-ink px-4 py-2 text-sm" to="/onboard">
              Create my future self
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

const APP_NAV = [
  { to: "/dashboard", label: "Journal", end: true },
  { to: "/dashboard/chat", label: "Future Me" },
  { to: "/dashboard/missions", label: "Missions" },
  { to: "/dashboard/transformation", label: "Growth" },
  { to: "/dashboard/privacy", label: "My Digital Shield" },
];

export function AppHeader() {
  const { profile } = useProfile();
  const [open, setOpen] = useState(false);
  const level = profile ? levelForXp(profile.xp) : null;

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
      <div className="site-shell flex min-h-16 items-center justify-between gap-3 py-2">
        <div className="flex items-center gap-3">
          <Brand />
          {level ? (
            <span className="hidden rounded-full border border-ink/20 bg-white px-2.5 py-1 text-xs font-extrabold text-ink-soft sm:inline-flex">
              {profile?.xp ?? 0} XP · Lv {level.level}
            </span>
          ) : null}
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {APP_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-[0.82rem] font-extrabold transition-colors ${
                  isActive
                    ? "bg-ink text-cream"
                    : "text-ink-soft hover:bg-lavender/60 hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {profile ? (
            <Link
              to="/dashboard"
              className="relative hidden h-10 w-10 overflow-hidden rounded-full border-2 border-ink bg-white sm:block"
              aria-label="My journal"
            >
              <DoodleAvatar spec={generateDoodleAvatar(profile)} className="h-full w-full scale-[1.35] translate-y-1" />
            </Link>
          ) : null}
          <button
            type="button"
            className="btn-ghost h-10 w-10 p-0 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-ink/10 bg-cream lg:hidden">
          <div className="site-shell flex flex-col py-2">
            {APP_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-extrabold ${
                    isActive ? "bg-lavender text-ink" : "text-ink-soft"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-ink/10 bg-white/50">
      <div className="site-shell flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Brand />
          <p className="mt-2 max-w-sm text-sm font-semibold text-ink-soft">
            Your present. Your possibilities. Your future. A playful journal, not a prediction.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-ink-soft">
          <Link className="hover:text-ink" to="/privacy">
            Privacy
          </Link>
          <Link className="hover:text-ink" to="/onboard">
            Create yours
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft/80">
            <ShieldCheck className="h-4 w-4" /> Stored in your browser
          </span>
        </div>
      </div>
      <div className="border-t border-ink/10 py-4 text-center text-xs font-semibold text-ink-soft/70">
        Drawn with care. Future Me is an imagined direction, not a forecast.
      </div>
    </footer>
  );
}

export function DemoBanner() {
  const { profile } = useProfile();
  if (!profile?.demo) return null;
  return (
    <div className="border-b border-ink/10 bg-butter/70">
      <div className="site-shell flex flex-wrap items-center justify-between gap-2 py-2 text-xs font-bold text-ink/80">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-4 w-4" /> You're exploring the demo journal of Alex — every mission and chat reply is
          fully editable and deletable.
        </span>
        <Link to="/onboard" className="underline decoration-2 underline-offset-2 hover:text-ink">
          Make your own instead
        </Link>
      </div>
    </div>
  );
}
