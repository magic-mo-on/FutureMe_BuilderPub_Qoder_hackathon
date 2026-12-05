import { useId } from "react";
import { PALETTES } from "@/lib/engine/analyze";
import type { AvatarSpec } from "@/lib/types";
import { DoodleGlyph, type DoodleName } from "@/components/doodle/Glyphs";

const INK = "#332C44";

const baseStroke = {
  fill: "none",
  stroke: INK,
  strokeWidth: 2.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const softStroke = {
  ...baseStroke,
  strokeWidth: 2.1,
  opacity: 0.75,
};

function pal(name: string) {
  return PALETTES[name] ?? PALETTES.lavender;
}

const DOODLE_SLOTS = [
  { x: 66, y: 88, scale: 0.98, rotate: -7 },
  { x: 356, y: 96, scale: 0.88, rotate: 6 },
  { x: 44, y: 228, scale: 0.78, rotate: -4 },
  { x: 378, y: 218, scale: 0.72, rotate: 7 },
  { x: 92, y: 446, scale: 0.62, rotate: 3 },
  { x: 334, y: 450, scale: 0.58, rotate: -5 },
  { x: 214, y: 46, scale: 0.68, rotate: 2 },
];

export function DoodleAvatar({
  spec,
  className,
  title,
  speaking = false,
}: {
  spec: AvatarSpec;
  className?: string;
  title?: string;
  speaking?: boolean;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const palette = pal(spec.colorPalette[0] ?? "lavender");
  const light = pal(spec.colorPalette[1] ?? "sky").light;
  const accent = palette.accent;
  const deep = palette.deep;
  const doodles = spec.surroundingDoodles.slice(0, DOODLE_SLOTS.length) as DoodleName[];

  return (
    <svg
      viewBox="0 0 420 480"
      className={className}
      role="img"
      aria-label={
        title ??
        `Hand-drawn doodle character: ${spec.characterName}. ${spec.expression} expression, ${spec.outfit} outfit, accessories: ${spec.accessories.join(", ") || "none"}.`
      }
    >
      <defs>
        <radialGradient id={`blob-${uid}`} cx="50%" cy="45%" r="62%">
          <stop offset="0%" stopColor={light} stopOpacity="0.95" />
          <stop offset="72%" stopColor={light} stopOpacity="0.55" />
          <stop offset="100%" stopColor={light} stopOpacity="0.1" />
        </radialGradient>
        <radialGradient id={`aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
          <stop offset="60%" stopColor={accent} stopOpacity="0.22" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <filter id={`rough-${uid}`} x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018"
            numOctaves="2"
            seed={spec.seed % 97}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.7"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      {spec.aura ? (
        <circle cx="210" cy="238" r="212" fill={`url(#aura-${uid})`} />
      ) : null}

      <path
        d="M210 34c92-2 160 62 168 160 8 100-42 202-136 232-84 27-172-24-190-118-17-90 24-186 106-238 16-10 34-17 52-36z"
        fill={`url(#blob-${uid})`}
      />
      <ellipse
        cx="210"
        cy="452"
        rx="112"
        ry="12"
        fill={deep}
        opacity="0.13"
      />

      {spec.aura ? (
        <g opacity="0.7">
          <ellipse
            cx="210"
            cy="240"
            rx="184"
            ry="204"
            fill="none"
            stroke={deep}
            strokeWidth="2"
            strokeDasharray="2 12"
            strokeLinecap="round"
          />
          <path
            d="M210 14v10M210 468v-6M14 238h10M402 238h-8"
            stroke={deep}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {doodles.map((name, index) => {
        const slot = DOODLE_SLOTS[index];
        return (
          <g
            key={`${name}-${index}`}
            transform={`translate(${slot.x} ${slot.y}) rotate(${slot.rotate}) scale(${slot.scale})`}
            color={INK}
          >
            <g transform="translate(-24 -24)">
              <DoodleGlyph name={name} className="h-12 w-12" />
            </g>
          </g>
        );
      })}

      <g filter={`url(#rough-${uid})`}>
        <Character spec={spec} accent={accent} deep={deep} speaking={speaking} />
      </g>

      <Props spec={spec} accent={accent} />

      {spec.aura ? (
        <g stroke={deep} strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
          <path d="M74 158v10M69 163h10" />
          <path d="M350 176v8M346 180h8" />
          <path d="M338 318v7M334.5 321.5h7" />
          <circle cx="82" cy="268" r="2" fill={deep} stroke="none" />
          <circle cx="372" cy="292" r="2" fill={deep} stroke="none" />
        </g>
      ) : null}
    </svg>
  );
}

function Character({
  spec,
  accent,
  deep,
  speaking,
}: {
  spec: AvatarSpec;
  accent: string;
  deep: string;
  speaking: boolean;
}) {
  const { hairColor, skinTone, outfitColor } = spec;
  const hair = { ...baseStroke, fill: hairColor };
  const skin = { ...baseStroke, fill: skinTone };

  return (
    <g>
      {/* hair behind head */}
      <HairBack style={spec.hairStyle} hair={hair} />

      {/* neck */}
      <path d="M193 286l31 1 3 53c-10 11-26 12-37 2z" {...skin} />

      {/* torso */}
      <path
        d="M117 480c-1-62 22-113 59-131 10-5 21-8 34-8s24 3 34 9c37 19 60 68 59 130z"
        fill={outfitColor}
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      <OutfitBack spec={spec} accent={accent} />

      {/* head */}
      <path
        d="M210 94c49 1 79 38 81 92 2 60-32 108-80 112-45 3-82-39-82-101 0-58 31-99 81-103z"
        {...skin}
      />
      <ellipse cx="129" cy="203" rx="12" ry="15" {...skin} />
      <ellipse cx="291" cy="203" rx="12" ry="15" {...skin} />

      <HairFront style={spec.hairStyle} hair={hair} />

      {/* face */}
      <Face spec={spec} speaking={speaking} />

      {/* glasses sit on the face */}
      {spec.accessories.includes("round-glasses") ? (
        <g {...baseStroke} strokeWidth="2.9">
          <circle cx="180" cy="197" r="21" fill="#ffffff" fillOpacity="0.18" />
          <circle cx="240" cy="197" r="21" fill="#ffffff" fillOpacity="0.18" />
          <path d="M201 197q9-7 18 0" />
          <path d="M159 192l-27-4M261 192l27-4" />
          <path d="M161 186q18-10 36-2M221 184q19-8 37 2" opacity="0.35" strokeWidth="2" />
        </g>
      ) : null}
      {spec.accessories.includes("square-glasses") ? (
        <g {...baseStroke} strokeWidth="2.8">
          <rect x="161" y="180" width="38" height="33" rx="8" fill="#ffffff" fillOpacity="0.16" />
          <rect x="221" y="180" width="38" height="33" rx="8" fill="#ffffff" fillOpacity="0.16" />
          <path d="M199 195h22M157 193l-25-4M285 193l25-4" />
        </g>
      ) : null}

      <OutfitFront spec={spec} accent={accent} deep={deep} />

      {spec.accessories.includes("headphones") ? (
        <g>
          <path
            d="M118 196c0-74 40-116 92-116s92 42 92 116"
            fill="none"
            stroke={INK}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M118 196c0-74 40-116 92-116s92 42 92 116"
            fill="none"
            stroke={deep}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="1 7"
          />
          <rect x="103" y="176" width="27" height="46" rx="12" fill={deep} stroke={INK} strokeWidth="2.6" />
          <rect x="290" y="176" width="27" height="46" rx="12" fill={deep} stroke={INK} strokeWidth="2.6" />
        </g>
      ) : null}

      {spec.accessories.includes("beanie") ? (
        <g>
          <path
            d="M126 158c2-62 40-94 84-94s82 32 84 94c-24-11-50-15-84-15s-60 4-84 15z"
            fill={accent}
            stroke={INK}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M126 152c26-11 54-15 84-15s58 4 84 15l1 22c-26-10-56-14-85-14s-59 4-85 14z"
            fill="#ffffff"
            fillOpacity="0.55"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M154 146v22M182 141v23M210 140v24M238 141v23M266 146v22" stroke={INK} strokeWidth="1.6" opacity="0.55" />
          <circle cx="210" cy="56" r="13" fill={accent} stroke={INK} strokeWidth="2.6" />
        </g>
      ) : null}

      {spec.accessories.includes("earrings") ? (
        <g stroke={deep} strokeWidth="2.6" fill="none">
          <circle cx="126" cy="234" r="6" />
          <circle cx="294" cy="234" r="6" />
        </g>
      ) : null}

      {spec.accessories.includes("lanyard") ? (
        <g>
          <path
            d="M193 352l17 66 17-66"
            fill="none"
            stroke={deep}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M193 352l17 66 17-66" fill="none" stroke={INK} strokeWidth="1.4" opacity="0.5" />
        </g>
      ) : null}
      {spec.accessories.includes("badge") ? (
        <g transform={spec.accessories.includes("lanyard") ? "translate(193 412)" : "translate(146 402)"}>
          <rect width="34" height="40" rx="4.5" fill="#FFFDF8" stroke={INK} strokeWidth="2.3" />
          <path d="M7 12h20M7 19h20M7 26h13" stroke={INK} strokeWidth="1.7" strokeLinecap="round" opacity="0.65" />
          <circle cx="24" cy="31" r="3" fill={deep} opacity="0.85" />
        </g>
      ) : null}
    </g>
  );
}

function HairBack({
  style,
  hair,
}: {
  style: AvatarSpec["hairStyle"];
  hair: Record<string, string | number>;
}) {
  switch (style) {
    case "short":
      return (
        <path
          d="M210 62c66 0 108 48 108 126 0 46-6 78-14 98l-188 0c-8-20-14-52-14-98C102 110 144 62 210 62z"
          {...(hair as object)}
          strokeWidth="2.6"
        />
      );
    case "bob":
      return (
        <path
          d="M210 58c74 0 114 52 112 140-1 58-10 92-20 108l-184 0c-10-16-19-50-20-108C96 110 136 58 210 58z"
          {...(hair as object)}
          strokeWidth="2.6"
        />
      );
    case "long":
      return (
        <g>
          <path
            d="M210 60c72 0 112 50 110 132-1 50-8 80-16 96l-188 0c-8-16-15-46-16-96C98 110 138 60 210 60z"
            {...(hair as object)}
            strokeWidth="2.6"
          />
          <path
            d="M120 180c-8 74-14 158-8 268l36-6c-6-92-2-176 6-236zM300 180c8 74 14 158 8 268l-36-6c6-92 2-176-6-236z"
            {...(hair as object)}
            strokeWidth="2.6"
          />
        </g>
      );
    case "bun":
      return (
        <g>
          <circle cx="252" cy="58" r="27" {...(hair as object)} strokeWidth="2.6" />
          <path d="M252 84c-26-8-58 4-58 26" fill="none" stroke={INK} strokeWidth="2" opacity="0.4" />
          <path
            d="M210 56c64 0 104 46 104 116 0 42-6 72-14 92l-180 0c-8-20-14-50-14-92C106 102 146 56 210 56z"
            {...(hair as object)}
            strokeWidth="2.6"
          />
        </g>
      );
    case "wavy":
      return (
        <g>
          <path
            d="M210 56c72 0 112 50 110 138-1 46-8 72-16 88-8 24-30 40-52 34-20-6-26-24-18-40 6-14 2-28-14-36-22-12-52-2-60 16-6 14-22 22-40 16-16-6-24-24-16-40 16-34 34-56 34-94C138 100 150 56 210 56z"
            {...(hair as object)}
            strokeWidth="2.6"
          />
          <path d="M136 210c-10 34-12 66-8 94M286 206c8 36 8 70 2 98" fill="none" stroke={INK} strokeWidth="1.8" opacity="0.35" />
        </g>
      );
    case "curly":
    default:
      return (
        <g>
          <circle cx="146" cy="140" r="42" {...(hair as object)} strokeWidth="2.6" />
          <circle cx="180" cy="96" r="44" {...(hair as object)} strokeWidth="2.6" />
          <circle cx="228" cy="84" r="45" {...(hair as object)} strokeWidth="2.6" />
          <circle cx="272" cy="110" r="40" {...(hair as object)} strokeWidth="2.6" />
          <circle cx="292" cy="158" r="34" {...(hair as object)} strokeWidth="2.6" />
          <circle cx="122" cy="196" r="27" {...(hair as object)} strokeWidth="2.6" />
          <circle cx="300" cy="200" r="25" {...(hair as object)} strokeWidth="2.6" />
          <path d="M150 130c8 10 8 22 2 32M208 92c10 8 12 20 8 30M264 124c8 10 8 22 2 32" fill="none" stroke={INK} strokeWidth="1.6" opacity="0.3" />
        </g>
      );
  }
}

function HairFront({
  style,
  hair,
}: {
  style: AvatarSpec["hairStyle"];
  hair: Record<string, string | number>;
}) {
  switch (style) {
    case "short":
      return (
        <g>
          <path
            d="M132 168c2-48 36-76 78-74 44 2 72 28 78 70-22-16-46-24-78-24-30 0-56 10-78 28z"
            {...(hair as object)}
            strokeWidth="2.4"
          />
          <path d="M182 102c16 10 22 24 20 40M238 102c-8 12-10 24-8 36" fill="none" stroke={INK} strokeWidth="1.5" opacity="0.3" />
        </g>
      );
    case "bob":
      return (
        <g>
          <path
            d="M134 174c0-46 32-74 76-74s76 28 76 72c-20-18-44-26-76-26-30 0-56 10-76 28z"
            {...(hair as object)}
            strokeWidth="2.4"
          />
          <path d="M137 166c-2 22 0 40 4 54M283 162c2 22 0 42-4 56" fill="none" stroke={INK} strokeWidth="2.2" opacity="0.4" />
        </g>
      );
    case "long":
      return (
        <g>
          <path
            d="M132 180c-2-52 34-80 78-80 46 0 80 30 78 80-18-24-40-34-60-36 6 18 4 30-2 40-8-20-20-32-36-36-10 16-28 26-58 32z"
            {...(hair as object)}
            strokeWidth="2.4"
          />
          <path d="M146 156c-4 32-2 62 2 84M274 152c4 34 2 66-2 88" fill="none" stroke={INK} strokeWidth="2" opacity="0.4" />
        </g>
      );
    case "bun":
      return (
        <g>
          <path
            d="M132 172c0-50 34-78 78-78 44 0 78 28 78 78-22-20-44-28-72-26 8 8 12 18 12 28-22-14-48-16-66-6-12 6-22 8-30 4z"
            {...(hair as object)}
            strokeWidth="2.4"
          />
          <path d="M222 96c14 8 20 20 18 34" fill="none" stroke={INK} strokeWidth="1.6" opacity="0.35" />
        </g>
      );
    case "wavy":
      return (
        <g>
          <path
            d="M132 176c-2-50 34-78 78-78 46 0 80 30 78 78-14-16-30-26-48-30 4 12 2 22-6 30-10-18-26-30-44-32-2 16-18 28-58 32z"
            {...(hair as object)}
            strokeWidth="2.4"
          />
          <path d="M144 174c-6 20-6 40-2 58M278 170c6 22 6 42 2 60" fill="none" stroke={INK} strokeWidth="2" opacity="0.4" />
        </g>
      );
    case "curly":
    default:
      return (
        <g>
          <circle cx="154" cy="132" r="24" {...(hair as object)} strokeWidth="2.4" />
          <circle cx="188" cy="110" r="26" {...(hair as object)} strokeWidth="2.4" />
          <circle cx="226" cy="108" r="26" {...(hair as object)} strokeWidth="2.4" />
          <circle cx="260" cy="128" r="23" {...(hair as object)} strokeWidth="2.4" />
          <circle cx="136" cy="162" r="18" {...(hair as object)} strokeWidth="2.4" />
          <path d="M160 120c6 8 8 16 6 24M204 102c8 6 10 16 8 26M246 112c6 8 6 18 2 26" fill="none" stroke={INK} strokeWidth="1.5" opacity="0.3" />
        </g>
      );
  }
}

function Face({ spec, speaking }: { spec: AvatarSpec; speaking: boolean }) {
  const { expression } = spec;
  const curious = expression === "curious";
  const confident = expression === "confident";
  const focused = expression === "focused";
  const warm = expression === "warm";

  return (
    <g>
      {/* brows */}
      {curious ? (
        <g stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M163 171q16-9 31-1" />
          <path d="M227 166q15-11 30-2" />
        </g>
      ) : confident ? (
        <g stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M164 169q16-7 31 0" />
          <path d="M227 169q15-7 30 0" />
        </g>
      ) : focused ? (
        <g stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M164 167l30 4" />
          <path d="M227 171l30-4" />
        </g>
      ) : (
        <g stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M166 168q14-6 28 0" />
          <path d="M228 168q14-6 28 0" />
        </g>
      )}

      {/* eyes */}
      <g>
        <ellipse cx="180" cy="197" rx="9.5" ry="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="240" cy="197" rx="9.5" ry="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        <circle cx={curious ? 181.5 : 180} cy={curious ? 194.5 : 198} r="4.6" fill={INK} />
        <circle cx={curious ? 241.5 : 240} cy={curious ? 194.5 : 198} r="4.6" fill={INK} />
        <circle cx={curious ? 183.5 : 182} cy={curious ? 192.5 : 195.5} r="1.5" fill="#FFFFFF" />
        <circle cx={curious ? 243.5 : 242} cy={curious ? 192.5 : 195.5} r="1.5" fill="#FFFFFF" />
        {confident ? (
          <g stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.55">
            <path d="M171 184q9-5 18 0" />
            <path d="M231 184q9-5 18 0" />
          </g>
        ) : null}
      </g>

      {/* blush */}
      <ellipse cx="157" cy="226" rx="13" ry="7" fill="#FFCDB2" opacity={warm || curious ? 0.65 : 0.4} />
      <ellipse cx="263" cy="226" rx="13" ry="7" fill="#FFCDB2" opacity={warm || curious ? 0.65 : 0.4} />

      {/* nose */}
      <path d="M208 212q4 7-2 10" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* mouth */}
      {speaking ? (
        <g className="avatar-mouth-talking">
          <ellipse cx="210" cy="241" rx="13.5" ry="8.5" fill="#7E4148" stroke={INK} strokeWidth="2.6" />
          <ellipse cx="210" cy="237.6" rx="9.5" ry="3.2" fill="#FFFFFF" opacity="0.92" />
          <path d="M199 247q11 5 22 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        </g>
      ) : confident ? (
        <g>
          <path d="M192 235q18 18 36 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M192 235q18 6 36 0" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
        </g>
      ) : curious ? (
        <path d="M198 237q12 9 24-1" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      ) : focused ? (
        <path d="M198 238q12 5 24 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      ) : (
        <g>
          <path d="M195 236q15 13 30-1" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M209 243q2 2 4 0" fill="none" stroke="#B4696B" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {confident ? (
        <path d="M200 259q10 6 20 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      ) : null}
    </g>
  );
}

function OutfitBack({ spec, accent }: { spec: AvatarSpec; accent: string }) {
  if (spec.outfit === "hoodie") {
    return (
      <path
        d="M168 344c8-22 24-34 42-34s34 12 42 34c-14 12-28 16-42 16s-28-4-42-16z"
        fill="#ffffff"
        fillOpacity="0.38"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    );
  }
  if (spec.outfit === "labcoat") {
    return (
      <path
        d="M180 340c8-8 19-12 30-12s22 4 30 12l-12 34h-36z"
        fill={accent}
        fillOpacity="0.35"
        stroke={INK}
        strokeWidth="2.2"
      />
    );
  }
  if (spec.outfit === "turtleneck") {
    return (
      <path
        d="M180 318c6-12 18-18 30-18s24 6 30 18l4 36c-12-10-22-14-34-14s-22 4-34 14z"
        fill={accent}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    );
  }
  if (spec.outfit === "blazer") {
    return (
      <path
        d="M178 340c8-8 20-12 32-12s24 4 32 12l-10 40h-44z"
        fill="#FFF9F0"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
    );
  }
  return null;
}

function OutfitFront({
  spec,
  accent,
  deep,
}: {
  spec: AvatarSpec;
  accent: string;
  deep: string;
}) {
  switch (spec.outfit) {
    case "hoodie":
      return (
        <g>
          <path d="M186 358l-8 82M234 358l8 82" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="177" cy="442" r="2.6" fill={INK} />
          <circle cx="243" cy="442" r="2.6" fill={INK} />
          <path
            d="M156 414q54-14 108 0l-4 54h-100z"
            fill="none"
            stroke={INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
            opacity="0.7"
          />
          <path d="M148 380c-8 30-8 60-4 90M272 380c8 30 8 60 4 90" fill="none" stroke={INK} strokeWidth="2" opacity="0.35" />
          <path d="M118 466h32M270 466h34" stroke={INK} strokeWidth="2.4" opacity="0.5" />
        </g>
      );
    case "labcoat":
      return (
        <g>
          <path d="M178 342l32 64 32-64-14-6-18 22-18-22z" fill="#FFFDF8" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M210 406v62" stroke={INK} strokeWidth="2.3" />
          <path d="M250 408h40v30h-40z" fill="#FFFDF8" stroke={INK} strokeWidth="2.2" transform="rotate(-3 270 423)" />
          <path d="M258 410l-2 22M266 410l1 22M274 411l2 18" stroke={deep} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="219" cy="428" r="3.2" fill={INK} />
          <circle cx="219" cy="450" r="3.2" fill={INK} />
          <path d="M150 380c-8 30-8 60-4 88M270 380c8 30 8 60 4 88" fill="none" stroke={INK} strokeWidth="2" opacity="0.3" />
        </g>
      );
    case "blazer":
      return (
        <g>
          <path d="M178 342l32 62 32-62-12-6-20 40-20-40z" fill="#FFF9F0" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M210 404v66" stroke={INK} strokeWidth="2.2" opacity="0.7" />
          <circle cx="220" cy="428" r="3.4" fill={INK} />
          <circle cx="220" cy="452" r="3.4" fill={INK} />
          <path d="M252 406h26v14h-18z" fill={accent} stroke={INK} strokeWidth="2" />
          <path d="M150 380c-8 30-8 60-4 88M270 380c8 30 8 60 4 88" fill="none" stroke={INK} strokeWidth="2" opacity="0.3" />
        </g>
      );
    case "turtleneck":
      return (
        <g>
          <path d="M186 338c6 8 14 12 24 12s18-4 24-12" fill="none" stroke={INK} strokeWidth="2.4" />
          <path d="M166 360v104M254 360v104" stroke={INK} strokeWidth="2" opacity="0.3" />
          <path d="M162 430h96" stroke={INK} strokeWidth="2" opacity="0.3" strokeDasharray="1 8" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M210 352v114" stroke={INK} strokeWidth="2.4" />
          <path d="M205 360h10v18h-10z" fill={INK} opacity="0.65" />
          <path d="M176 340l18 22-6 20-24-24zM244 340l-18 22 6 20 24-24z" fill="#ffffff" fillOpacity="0.35" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M148 426h44M228 426h44" stroke={INK} strokeWidth="2.2" opacity="0.55" />
        </g>
      );
  }
}

function Props({ spec, accent }: { spec: AvatarSpec; accent: string }) {
  const props = spec.props.slice(0, 3);
  const groups: Record<string, { x: number; y: number; rotate: number }> = {
    laptop: { x: 296, y: 392, rotate: 0 },
    notebook: { x: 64, y: 386, rotate: -7 },
    coffee: { x: 48, y: 312, rotate: 0 },
    plant: { x: 330, y: 316, rotate: 0 },
    tablet: { x: 138, y: 436, rotate: 6 },
  };

  return (
    <g>
      {props.map((prop) => {
        const pos = groups[prop];
        if (!pos) return null;
        return (
          <g key={prop} transform={`translate(${pos.x} ${pos.y}) rotate(${pos.rotate})`}>
            {prop === "laptop" ? <Laptop accent={accent} /> : null}
            {prop === "notebook" ? <Notebook /> : null}
            {prop === "coffee" ? <Coffee /> : null}
            {prop === "plant" ? <Plant /> : null}
            {prop === "tablet" ? <Tablet accent={accent} /> : null}
          </g>
        );
      })}
    </g>
  );
}

function Laptop({ accent }: { accent: string }) {
  return (
    <g>
      <rect x="0" y="0" width="80" height="52" rx="5" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
      <rect x="6" y="7" width="68" height="38" rx="3" fill="#2E2A3D" stroke={INK} strokeWidth="1.6" />
      <path d="M16 17h22M16 24h34M16 31h16M42 31h14" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="66" cy="35" r="4" fill={accent} />
      <path d="M-8 52h96l8 12H-14z" fill="#E8DFFF" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M26 57h28" stroke={INK} strokeWidth="2" opacity="0.4" />
      <path d="M62 4l6-8 2 8 8 2-8 3-2 8-6-8-6-3z" fill="#FFE9AE" stroke={INK} strokeWidth="1.6" transform="translate(8 2) scale(0.8)" />
    </g>
  );
}

function Notebook() {
  return (
    <g>
      <rect x="0" y="0" width="66" height="84" rx="4" fill="#FFF3CC" stroke={INK} strokeWidth="2.6" />
      <path d="M12 0v84" stroke={INK} strokeWidth="2" opacity="0.5" />
      {[12, 26, 40, 54, 68].map((y) => (
        <g key={y}>
          <circle cx="4" cy={y} r="3.6" fill="#FFFDF8" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}
      <path d="M22 18h32M22 30h24M22 42h32M22 54h18" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <path d="M24 68l3.5 5 7-9" fill="none" stroke="#7C5CE0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Coffee() {
  return (
    <g>
      <path d="M4 8h40v30c0 10-8 16-18 16h-4C12 54 4 48 4 38z" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M44 16h8c6 0 8 5 8 10s-2 10-8 10h-8" fill="none" stroke={INK} strokeWidth="2.6" />
      <path d="M14 0c-3 5 3 8 0 13M26 0c-3 5 3 8 0 13M34 0c-3 5 3 8 0 13" stroke={INK} strokeWidth="2" opacity="0.4" strokeLinecap="round" />
      <path d="M16 28c3-4 6-4 8 0 2-4 5-4 8 0-1 4-5 7-8 9-3-2-7-5-8-9z" fill="#FFCDB2" transform="translate(2 6) scale(0.7)" />
    </g>
  );
}

function Plant() {
  return (
    <g>
      <path d="M12 34h44l-6 30c-1 5-4 7-9 7H27c-5 0-8-2-9-7z" fill="#FFCDB2" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M12 42h44" stroke={INK} strokeWidth="2" opacity="0.5" />
      <path d="M34 34V8" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M34 18c-12 0-18-8-18-16 10-1 18 6 18 16z" fill="#CDE8D4" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M34 12c10 0 16-7 16-14-9-1-16 6-16 14z" fill="#CDE8D4" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M34 30c-8 0-12-5-12-11 7 0 12 4 12 11z" fill="#CDE8D4" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </g>
  );
}

function Tablet({ accent }: { accent: string }) {
  return (
    <g>
      <rect x="0" y="0" width="82" height="50" rx="7" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
      <rect x="7" y="7" width="68" height="36" rx="4" fill="#F3EDFF" stroke={INK} strokeWidth="1.8" />
      <path d="M16 18h18M16 26h30M16 34h12" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="56" cy="30" r="8" fill={accent} opacity="0.55" />
      <path d="M70 41l12-10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}
