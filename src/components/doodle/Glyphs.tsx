import type { SVGProps } from "react";

const stroke = {
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export type DoodleName =
  | "stars"
  | "sparkles"
  | "code"
  | "books"
  | "formula"
  | "cloud"
  | "rocket"
  | "flask"
  | "chart"
  | "quill"
  | "bolt"
  | "shield"
  | "compass"
  | "papers"
  | "palette";

interface GlyphProps {
  name: DoodleName;
  className?: string;
  filled?: boolean;
}

/** Small hand-drawn doodles used around avatars and across the journal. */
export function DoodleGlyph({ name, className, filled = true }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="48"
      height="48"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {glyphContent(name, filled)}
    </svg>
  );
}

function glyphContent(name: DoodleName, filled: boolean) {
  switch (name) {
    case "stars":
      return (
        <g>
          <path
            d="M22 8l2.6 8.1 8.2 2.6-8.2 2.6L22 29.4l-2.6-8.1-8.2-2.6 8.2-2.6z"
            fill={filled ? "#FFE9AE" : "none"}
            {...stroke}
          />
          <circle cx="38" cy="34" r="1.6" fill="currentColor" />
          <circle cx="10" cy="37" r="1.2" fill="currentColor" />
          <path d="M37 16v5M34.5 18.5h5" {...stroke} strokeWidth={1.8} />
        </g>
      );
    case "sparkles":
      return (
        <g>
          <path d="M18 10v9M13.5 14.5h9" {...stroke} />
          <path d="M31 17v6M28 20h6" {...stroke} strokeWidth={1.8} />
          <path d="M25 30v8M21 34h8" {...stroke} strokeWidth={1.6} />
          <circle cx="36" cy="33" r="1.5" fill="currentColor" />
        </g>
      );
    case "code":
      return (
        <g>
          <path d="M15 16l-9 8 9 8M33 16l9 8-9 8M28 12L20 36" {...stroke} />
        </g>
      );
    case "books":
      return (
        <g>
          <rect x="9" y="30" width="30" height="7" rx="1.6" fill={filled ? "#BDE0FE" : "none"} {...stroke} />
          <rect x="12" y="23" width="26" height="7" rx="1.6" fill={filled ? "#FFD9E0" : "none"} {...stroke} />
          <rect x="15" y="16" width="20" height="7" rx="1.6" fill={filled ? "#FFE9AE" : "none"} {...stroke} />
          <path d="M39 33h3M37 26h4M35 19h4" {...stroke} strokeWidth={2} />
        </g>
      );
    case "formula":
      return (
        <g>
          <path d="M10 12h9l-7 12c4 0 5 3 5 6s-2 6-6 6" {...stroke} />
          <path d="M25 36l4-12 5 3" {...stroke} />
          <path d="M31 27h8" {...stroke} />
          <path d="M39 22l2-4 2 4" {...stroke} strokeWidth={1.8} />
          <path d="M26 14h6M29 11v6" {...stroke} strokeWidth={1.8} />
        </g>
      );
    case "cloud":
      return (
        <g>
          <path
            d="M14 32c-4 0-7-2.6-7-6.2 0-3.4 2.8-6.1 6.3-6.1.7-3.4 3.5-5.7 7-5.7 3.6 0 6.6 2.5 7.2 5.9 3.4.2 6 2.8 6 6.1 0 3.6-3 6-6.6 6z"
            fill={filled ? "#DDF0FF" : "none"}
            {...stroke}
          />
          <path d="M12 38h16M18 42h12" {...stroke} strokeWidth={1.6} opacity={0.55} />
        </g>
      );
    case "rocket":
      return (
        <g transform="rotate(14 24 24)">
          <path
            d="M24 8c5 3 7 8 7 14v6l4 5-7-1-4 6-4-6-7 1 4-5v-6c0-6 2-11 7-14z"
            fill={filled ? "#FFCDB2" : "none"}
            {...stroke}
          />
          <circle cx="24" cy="20" r="3.4" fill="#FFF9F0" {...stroke} strokeWidth={2} />
          <path d="M24 39c-2 3-2 6 0 9 2-3 2-6 0-9z" fill="#FFE9AE" {...stroke} strokeWidth={2} />
        </g>
      );
    case "flask":
      return (
        <g>
          <path d="M19 8h10M21 8v10l-9 17c-1 2 .4 4 2.6 4h18.8c2.2 0 3.6-2 2.6-4l-9-17V8" fill="none" {...stroke} />
          <path
            d="M16 28h16l3 7c.5 1.4-.5 3-2 3H15c-1.5 0-2.5-1.6-2-3z"
            fill={filled ? "#CDE8D4" : "none"}
            {...stroke}
          />
          <circle cx="21" cy="32" r="1.4" fill="currentColor" />
          <circle cx="27" cy="35" r="1" fill="currentColor" />
        </g>
      );
    case "chart":
      return (
        <g>
          <path d="M9 38V12M9 38h30" {...stroke} />
          <rect x="14" y="28" width="5" height="7" fill={filled ? "#BDE0FE" : "none"} {...stroke} strokeWidth={2} />
          <rect x="23" y="22" width="5" height="13" fill={filled ? "#E8DFFF" : "none"} {...stroke} strokeWidth={2} />
          <path d="M12 20l8-5 6 3 10-8" {...stroke} />
          <path d="M33 10h4v4" {...stroke} strokeWidth={2} />
        </g>
      );
    case "quill":
      return (
        <g>
          <path
            d="M38 8c-8 1-16 5-21 12-3 4-4 8-3 12 5 1 10-1 13-4 7-5 10-13 11-20z"
            fill={filled ? "#E8DFFF" : "none"}
            {...stroke}
          />
          <path d="M14 34l8-8M19 31l-2 6-5 2 1-6z" {...stroke} strokeWidth={2} />
          <path d="M27 16c-3 3-5 6-6 9" {...stroke} strokeWidth={1.6} opacity={0.7} />
        </g>
      );
    case "bolt":
      return (
        <path
          d="M27 6L12 27h9l-3 15 16-22h-9z"
          fill={filled ? "#FFE9AE" : "none"}
          {...stroke}
        />
      );
    case "shield":
      return (
        <g>
          <path
            d="M24 7l13 5v10c0 8-5 15-13 19-8-4-13-11-13-19V12z"
            fill={filled ? "#E8DFFF" : "none"}
            {...stroke}
          />
          <path d="M18 24l4 4 8-9" {...stroke} />
        </g>
      );
    case "compass":
      return (
        <g>
          <circle cx="24" cy="25" r="16" fill={filled ? "#FFF3CC" : "none"} {...stroke} />
          <path d="M30 18l-3.5 9.5L17 31l3.5-9.5z" fill="#FFCDB2" {...stroke} strokeWidth={2} />
          <circle cx="24" cy="25" r="1.6" fill="currentColor" />
          <path d="M24 6v3M24 41v3M5 25h3M40 25h3" {...stroke} strokeWidth={2} />
        </g>
      );
    case "papers":
      return (
        <g>
          <rect x="12" y="10" width="20" height="26" rx="2" fill="#FFFDF8" {...stroke} transform="rotate(-6 22 23)" />
          <rect x="19" y="14" width="20" height="26" rx="2" fill={filled ? "#FFFFFF" : "none"} {...stroke} transform="rotate(5 29 27)" />
          <path d="M24 24h9M24 28h9M24 32h6" {...stroke} strokeWidth={1.8} transform="rotate(5 29 27)" />
        </g>
      );
    case "palette":
      return (
        <g>
          <path
            d="M24 7c10 0 17 7 17 15 0 5-4 7-8 7h-4c-2 0-3 1-3 3 0 3 2 4 2 6 0 2-2 3-4 3-10 0-17-8-17-17S14 7 24 7z"
            fill={filled ? "#FFE3D1" : "none"}
            {...stroke}
          />
          <circle cx="18" cy="17" r="2" fill="#A78BFA" />
          <circle cx="28" cy="14" r="2" fill="#BDE0FE" />
          <circle cx="34" cy="21" r="2" fill="#CDE8D4" />
          <circle cx="17" cy="27" r="2" fill="#FFD9E0" />
          <circle cx="30" cy="30" r="2.6" fill="#FFF9F0" {...stroke} strokeWidth={1.8} />
        </g>
      );
    default:
      return null;
  }
}

/* ------------------------- tiny trait / interest glyphs ------------------------- */

export type TinyGlyphName =
  | "eye"
  | "chart"
  | "spark"
  | "compass"
  | "moon"
  | "sun"
  | "bolt"
  | "heart"
  | "ai"
  | "tech"
  | "research"
  | "design"
  | "startup"
  | "science"
  | "art"
  | "business"
  | "sports";

export function TinyGlyph({
  name,
  className,
  ...rest
}: { name: TinyGlyphName; className?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true" {...rest}>
      {tinyContent(name)}
    </svg>
  );
}

function tinyContent(name: TinyGlyphName) {
  const s = {
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "eye":
      return (
        <g>
          <path d="M2.5 12c3-4.5 6.2-6.5 9.5-6.5S18.5 7.5 21.5 12c-3 4.5-6.2 6.5-9.5 6.5S5.5 16.5 2.5 12z" {...s} />
          <circle cx="12" cy="12" r="2.7" fill="currentColor" />
        </g>
      );
    case "chart":
      return (
        <g>
          <path d="M4 20V4M4 20h16" {...s} />
          <path d="M7 16l4-5 3 2 5-6" {...s} />
          <path d="M16 7h3v3" {...s} />
        </g>
      );
    case "spark":
      return <path d="M12 2.5l2 6.5 6.5 2-6.5 2-2 6.5-2-6.5L3.5 11l6.5-2z" fill="currentColor" opacity={0.85} />;
    case "compass":
      return (
        <g>
          <circle cx="12" cy="12" r="9" {...s} />
          <path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor" opacity={0.8} {...s} />
        </g>
      );
    case "moon":
      return <path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z" fill="currentColor" opacity={0.85} />;
    case "sun":
      return (
        <g>
          <circle cx="12" cy="12" r="4" fill="currentColor" opacity={0.8} />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19" {...s} />
        </g>
      );
    case "bolt":
      return <path d="M13.5 2L5 13h5l-1.5 9L19 10h-5.5z" fill="currentColor" opacity={0.85} />;
    case "heart":
      return <path d="M12 20c-5-3.5-8.5-6.6-8.5-10.4A4.6 4.6 0 0112 6a4.6 4.6 0 018.5 3.6C20.5 13.4 17 16.5 12 20z" fill="currentColor" opacity={0.85} />;
    case "ai":
      return (
        <g>
          <rect x="4" y="4" width="16" height="16" rx="4" {...s} />
          <path d="M9 9.5h6v6H9zM12 4V2M12 22v-2M4 12H2M22 12h-2" {...s} />
          <circle cx="12" cy="12" r="1.3" fill="currentColor" />
        </g>
      );
    case "tech":
      return (
        <g>
          <rect x="3" y="5" width="18" height="12" rx="2" {...s} />
          <path d="M8 21h8M12 17v4" {...s} />
        </g>
      );
    case "research":
      return (
        <g>
          <circle cx="10.5" cy="10.5" r="7" {...s} />
          <path d="M15.5 15.5L21 21" {...s} />
          <path d="M7.5 10.5h6M10.5 7.5v6" {...s} strokeWidth={1.4} />
        </g>
      );
    case "design":
      return (
        <g>
          <path d="M12 2l6 6-8 12-6 2 2-6z" {...s} />
          <circle cx="11" cy="11" r="1.4" fill="currentColor" />
          <path d="M18 8l-4 8" {...s} strokeWidth={1.3} />
        </g>
      );
    case "startup":
      return (
        <g>
          <path d="M12 3c3 2 4.5 5 4.5 9v4l2.5 3-4-1-3 4-3-4-4 1 2.5-3v-4C7.5 8 9 5 12 3z" {...s} />
          <circle cx="12" cy="10.5" r="1.7" {...s} />
        </g>
      );
    case "science":
      return (
        <g>
          <path d="M9.5 3h5M10.5 3v5l-4.5 9c-.6 1.2.2 2.5 1.5 2.5h9c1.3 0 2.1-1.3 1.5-2.5L13.5 8V3" {...s} />
          <path d="M8 14h8" {...s} />
        </g>
      );
    case "art":
      return (
        <g>
          <path d="M15 3l6 6-9 9-6-6z" {...s} />
          <path d="M9 12l-5 5v4h4l5-5" {...s} />
          <path d="M4 21c2 .5 3-.5 3.5-1.5" {...s} strokeWidth={1.3} />
        </g>
      );
    case "business":
      return (
        <g>
          <rect x="3" y="7" width="18" height="13" rx="2" {...s} />
          <path d="M8.5 7V5a2 2 0 012-2h3a2 2 0 012 2v2M3 12h18" {...s} />
        </g>
      );
    case "sports":
      return (
        <g>
          <circle cx="12" cy="12" r="9" {...s} />
          <path d="M12 3c2.5 3 4 5.7 4 9s-1.5 6-4 9M12 3c-2.5 3-4 5.7-4 9s1.5 6 4 9M3.5 9h17M3.5 15h17" {...s} strokeWidth={1.2} />
        </g>
      );
    default:
      return null;
  }
}

/* ------------------------- aspiration illustrations ------------------------- */

export type AspirationGlyphName =
  | "shield"
  | "flask"
  | "rocket"
  | "blueprint"
  | "palette"
  | "megaphone"
  | "quill"
  | "compass";

const aspirationToDoodle: Record<string, DoodleName> = {
  shield: "shield",
  flask: "flask",
  rocket: "rocket",
  palette: "palette",
  quill: "quill",
  compass: "compass",
};

export function AspirationGlyph({ icon, className }: { icon: AspirationGlyphName; className?: string }) {
  const doodle = aspirationToDoodle[icon];
  if (doodle) return <DoodleGlyph name={doodle} className={className} />;
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" className={className} fill="none" aria-hidden="true">
      {icon === "blueprint" ? (
        <g {...stroke}>
          <rect x="7" y="7" width="34" height="34" rx="2" fill="#DDF0FF" />
          <path d="M13 16h10v9H13zM28 16h7M28 21h7M13 31h22M13 36h14" />
          <path d="M36 30l3 8-8-3z" fill="#FFCDB2" />
        </g>
      ) : (
        <g {...stroke}>
          <path d="M10 17l14-6 9 5-1 9-12 8-9-5z" fill="#FFE3D1" />
          <path d="M24 11l2 21M15 33l5-14 11-3" />
          <path d="M34 28c5 1 8 4 8 8" strokeWidth={2} />
          <path d="M36 33c1.5 0 3 .6 4 2" strokeWidth={2} />
          <path d="M9 11l2 2M39 12l-2 2" />
        </g>
      )}
    </svg>
  );
}
