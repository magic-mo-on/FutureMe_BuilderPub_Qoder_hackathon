import type { ReactNode } from "react";

export function SquiggleArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 70" className={className} aria-hidden="true" fill="none">
      <path
        d="M8 42c22-13 44-13 62-3 18 10 38 10 56-2 16-10 30-9 44 2"
        stroke="#332C44"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="1 8"
      />
      <path d="M152 22l18 17-23 10" stroke="#332C44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 14v12M34 20h12" stroke="#A78BFA" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="104" cy="22" r="2.2" fill="#A78BFA" />
    </svg>
  );
}

export function DoodleStar({ className, color = "#FFE9AE" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M20 3l3.6 10.4L34 17l-10.4 3.6L20 31l-3.6-10.4L6 17l10.4-3.6z"
        fill={color}
        stroke="#332C44"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className, color = "#A78BFA" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1v8M12 15v8M1 12h8M15 12h8"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Tape({ className }: { className?: string }) {
  return <div aria-hidden="true" className={`tape ${className ?? ""}`} />;
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`hand text-[1.15rem] tracking-wide text-grape-deep ${className ?? ""}`}
    >
      {children}
    </p>
  );
}

export function Sticker({
  children,
  tone = "lavender",
  className,
}: {
  children: ReactNode;
  tone?: "lavender" | "peach" | "sky" | "butter" | "sage";
  className?: string;
}) {
  const tones: Record<string, string> = {
    lavender: "bg-lavender",
    peach: "bg-peach",
    sky: "bg-sky",
    butter: "bg-butter",
    sage: "bg-sage",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink/80 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink shadow-[2px_2px_0_rgba(40,35,51,0.15)] ${tones[tone]} ${className ?? ""}`}
    >
      {children}
    </span>
  );
}

export function DottedConnector({ className }: { className?: string }) {
  return <div className={`dotted-rule w-full opacity-70 ${className ?? ""}`} aria-hidden="true" />;
}
