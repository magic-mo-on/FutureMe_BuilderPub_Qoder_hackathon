import {
  ASPIRATIONS,
  ARCHETYPES,
  aspirationById,
  type Archetype,
  type Aspiration,
  type SkillSeed,
} from "@/lib/engine/content";
import type {
  Accessory,
  AvatarSpec,
  Expression,
  FuturePersona,
  HairStyle,
  OutfitStyle,
  ProfileDraft,
  Prop,
  SkillLevel,
  SkillRow,
  SurroundingDoodle,
} from "@/lib/types";

export const PALETTES: Record<string, { accent: string; light: string; deep: string; name: string }> = {
  lavender: { accent: "#B9A6F2", light: "#EDE6FF", deep: "#8566E6", name: "lavender" },
  sky: { accent: "#A8CDEB", light: "#DDF0FF", deep: "#6FA6D8", name: "soft blue" },
  peach: { accent: "#F7BE9D", light: "#FFE3D1", deep: "#E6906B", name: "peach" },
  sage: { accent: "#B7D9BF", light: "#E3F3E6", deep: "#84B593", name: "sage" },
  rose: { accent: "#F4B8C4", light: "#FFE1E8", deep: "#DE8498", name: "rose" },
  butter: { accent: "#F2D98C", light: "#FFF3CC", deep: "#D9B654", name: "butter" },
};

export const SKIN_TONES = ["#F0C9A6", "#E0AC80", "#CB8F60", "#B1744A", "#8F5A38"];
export const HAIR_COLORS = ["#3A3042", "#5A3E2E", "#2C2A36", "#7A5540", "#4E3B57"];

export function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function createRng(seed: number): () => number {
  let state = seed || 1;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: T[], rng: () => number): T {
  return items[Math.floor(rng() * items.length) % items.length];
}

function normalized(draft: ProfileDraft): Set<string> {
  const raw = [
    draft.name,
    ...draft.personality,
    ...draft.interests,
    ...draft.skills,
    draft.hobbies,
    draft.education,
    draft.projects,
    draft.experience,
    draft.description,
    draft.vision,
    draft.aspirationTitle,
  ]
    .join(" ")
    .toLowerCase();
  return new Set(raw.split(/[^a-z0-9+#.]+/).filter(Boolean));
}

function hasAll(haystack: Set<string>, words: string[]): number {
  return words.reduce((count, word) => {
    const pieces = word.toLowerCase().split(/[^a-z0-9+#.]+/).filter(Boolean);
    return count + (pieces.every((piece) => haystack.has(piece)) ? 1 : 0);
  }, 0);
}

export function pickArchetype(draft: ProfileDraft, seed = 0): Archetype {
  const all = [draft.personality, draft.interests, draft.skills, draft.hobbies, draft.education]
    .flat()
    .map((entry) => entry.toLowerCase());
  const text = all.join(" ");
  let best = ARCHETYPES[0];
  let bestScore = -1;
  for (const archetype of ARCHETYPES) {
    const traitScore = archetype.personality.filter((trait) => text.includes(trait)).length * 2;
    const interestScore = archetype.interests.filter((interest) => text.includes(interest)).length;
    const score = traitScore + interestScore;
    if (score > bestScore) {
      best = archetype;
      bestScore = score;
    }
  }
  if (bestScore <= 0) {
    return ARCHETYPES[(hashString(draft.name || "you") + seed) % ARCHETYPES.length];
  }
  return best;
}

function chooseHair(draft: ProfileDraft, rng: () => number): HairStyle {
  const traits = draft.personality.map((trait) => trait.toLowerCase());
  const interests = draft.interests.map((interest) => interest.toLowerCase());
  if (traits.includes("creative") || interests.includes("art")) {
    return pick<HairStyle>(["curly", "wavy", "bob"], rng);
  }
  if (traits.includes("introverted")) return pick<HairStyle>(["long", "bob", "bun"], rng);
  if (traits.includes("adventurous")) return pick<HairStyle>(["short", "wavy"], rng);
  if (traits.includes("analytical")) return pick<HairStyle>(["short", "bob", "bun"], rng);
  return pick<HairStyle>(["short", "wavy", "curly", "long"], rng);
}

function choosePresentOutfit(draft: ProfileDraft): OutfitStyle {
  const interests = draft.interests.join(" ").toLowerCase();
  const text = `${interests} ${draft.education} ${draft.hobbies}`.toLowerCase();
  if (text.includes("science") || text.includes("research") || text.includes("lab")) return "labcoat";
  if (text.includes("design") || text.includes("art")) return "turtleneck";
  if (text.includes("business") || text.includes("entrepreneur") || text.includes("startup")) {
    return "blazer";
  }
  if (text.includes("sport")) return "jacket";
  return "hoodie";
}

function choosePresentAccessories(draft: ProfileDraft): Accessory[] {
  const text = [
    ...draft.personality,
    ...draft.interests,
    ...draft.skills,
    draft.education,
  ]
    .join(" ")
    .toLowerCase();
  const accessories: Accessory[] = [];
  if (text.includes("analytical") || text.includes("research") || text.includes("security")) {
    accessories.push("round-glasses");
  }
  if (text.includes("technology") || text.includes("programming") || text.includes("code")) {
    if (text.includes("introverted") || text.includes("music")) accessories.push("headphones");
  }
  if (text.includes("creative") || text.includes("art")) accessories.push("earrings");
  if (text.includes("adventurous") && accessories.length < 2) accessories.push("beanie");
  return accessories.slice(0, 2);
}

function choosePresentProps(draft: ProfileDraft): Prop[] {
  const text = [
    ...draft.interests,
    ...draft.skills,
    draft.education,
    draft.hobbies,
  ]
    .join(" ")
    .toLowerCase();
  const props: Prop[] = [];
  if (text.includes("programming") || text.includes("technology") || text.includes("code")) {
    props.push("laptop");
  }
  if (text.includes("research") || text.includes("reading") || text.includes("book")) {
    props.push("notebook");
  }
  if (text.includes("business") || text.includes("ambitious")) props.push("coffee");
  if (text.includes("science") || text.includes("empath")) props.push("plant");
  if (text.includes("design") || text.includes("art")) props.push("tablet");
  if (props.length === 0) props.push("notebook", "coffee");
  return Array.from(new Set(props)).slice(0, 2);
}

function presentDoodles(draft: ProfileDraft): SurroundingDoodle[] {
  const text = [...draft.interests, ...draft.skills, draft.hobbies].join(" ").toLowerCase();
  const doodles: SurroundingDoodle[] = ["stars"];
  if (text.includes("security")) doodles.push("shield");
  if (text.includes("programming") || text.includes("code")) doodles.push("code");
  if (text.includes("research") || text.includes("reading")) doodles.push("books");
  if (text.includes("ai") || text.includes("machine")) doodles.push("formula");
  if (text.includes("science")) doodles.push("flask");
  if (text.includes("design") || text.includes("art")) doodles.push("palette");
  if (text.includes("business") || text.includes("analytical")) doodles.push("chart");
  if (text.includes("adventur")) doodles.push("compass");
  if (doodles.length === 1) doodles.push("cloud");
  return Array.from(new Set(doodles)).slice(0, 4);
}

function futureOutfitFor(aspiration: Aspiration): OutfitStyle {
  switch (aspiration.icon) {
    case "flask":
    case "shield":
      return "labcoat";
    case "rocket":
    case "megaphone":
    case "blueprint":
      return "blazer";
    case "palette":
    case "quill":
      return "turtleneck";
    default:
      return "jacket";
  }
}

function futureAccessoriesFor(aspiration: Aspiration): Accessory[] {
  const base: Accessory[] =
    aspiration.icon === "palette"
      ? ["earrings", "round-glasses"]
      : ["round-glasses"];
  if (aspiration.icon === "flask" || aspiration.icon === "shield") base.push("badge", "lanyard");
  if (aspiration.icon === "rocket" || aspiration.icon === "megaphone") base.push("lanyard");
  if (aspiration.icon === "blueprint") base.push("square-glasses");
  if (aspiration.icon === "quill") base.push("beanie");
  return Array.from(new Set(base)).slice(0, 3);
}

function futurePropsFor(aspiration: Aspiration): Prop[] {
  switch (aspiration.icon) {
    case "flask":
      return ["laptop", "notebook", "plant"];
    case "shield":
      return ["laptop", "notebook", "coffee"];
    case "rocket":
      return ["laptop", "coffee", "notebook"];
    case "blueprint":
      return ["laptop", "tablet", "coffee"];
    case "palette":
      return ["tablet", "notebook", "coffee"];
    case "megaphone":
      return ["laptop", "notebook", "coffee"];
    case "quill":
      return ["notebook", "laptop", "plant"];
    default:
      return ["laptop", "notebook", "plant"];
  }
}

function futureDoodlesFor(aspiration: Aspiration): SurroundingDoodle[] {
  const shared: SurroundingDoodle[] = ["stars", "sparkles", "papers"];
  switch (aspiration.icon) {
    case "flask":
      return [...shared, "formula", "flask", "books"];
    case "shield":
      return [...shared, "shield", "code", "bolt"];
    case "rocket":
      return [...shared, "rocket", "chart", "bolt"];
    case "blueprint":
      return [...shared, "code", "chart", "compass"];
    case "palette":
      return [...shared, "palette", "cloud", "compass"];
    case "megaphone":
      return [...shared, "chart", "bolt", "compass"];
    case "quill":
      return [...shared, "books", "quill", "formula"];
    default:
      return [...shared, "compass", "cloud", "books"];
  }
}

export interface Analysis {
  archetype: Archetype;
  characterName: string;
  description: string;
  palette: string[];
  avatar: AvatarSpec;
  futureAvatar: AvatarSpec;
  future: FuturePersona;
  skills: SkillRow[];
}

function buildCharacterDescription(draft: ProfileDraft, archetype: Archetype): string {
  const hobby = draft.hobbies.trim();
  const topSkill = draft.skills[0];
  const interest = draft.interests[0];
  const extras: string[] = [];
  if (hobby) extras.push(`off-duty hours go to ${hobby.toLowerCase()}`);
  if (topSkill) extras.push(`keeps ${topSkill.toLowerCase()} within arm's reach`);
  else if (interest) extras.push(`follows ${interest.toLowerCase()} down every rabbit hole`);
  if (draft.education) extras.push(`currently ${draft.education.toLowerCase()}`);
  const tail = extras.length ? ` ${extras.join(", ")}.` : "";
  return `${archetype.blurb}${tail}`;
}

export function analyzeUserProfile(draft: ProfileDraft, seed = 0): Analysis {
  const archetype = pickArchetype(draft, seed);
  const aspiration = aspirationById(draft.aspirationId);
  const signature = hashString(
    JSON.stringify({
      name: draft.name,
      personality: draft.personality,
      interests: draft.interests,
      skills: draft.skills,
      hobbies: draft.hobbies,
      education: draft.education,
      aspiration: draft.aspirationId,
    }),
  );
  const rng = createRng(signature + seed * 7919);
  const palette = archetype.palette;
  const accent = PALETTES[palette[0]].accent;
  const skinTone = pick(SKIN_TONES, rng);
  const hairColor = pick(HAIR_COLORS, rng);
  const hairStyle = chooseHair(draft, rng);
  const expression: Expression = draft.personality.some((trait) =>
    /curious/i.test(trait),
  )
    ? "curious"
    : draft.personality.some((trait) => /introvert|emphat/i.test(trait))
      ? "warm"
      : draft.personality.some((trait) => /creative/i.test(trait))
        ? "hopeful"
        : "curious";

  const avatar: AvatarSpec = {
    characterName: archetype.characterName,
    personality: draft.personality.map((trait) => trait.toLowerCase()),
    expression,
    outfit: choosePresentOutfit(draft),
    outfitColor: accent,
    skinTone,
    hairStyle,
    hairColor,
    accessories: choosePresentAccessories(draft),
    props: choosePresentProps(draft),
    surroundingDoodles: presentDoodles(draft),
    colorPalette: palette,
    aura: false,
    visualStyle: "hand-drawn whimsical doodle illustration",
    seed: signature + seed,
  };

  const futureAvatar: AvatarSpec = {
    ...avatar,
    personality: Array.from(
      new Set([
        ...avatar.personality,
        "confident",
        "steady",
      ]),
    ),
    expression: "confident",
    outfit: futureOutfitFor(aspiration),
    outfitColor: PALETTES[palette[0]].deep,
    accessories: futureAccessoriesFor(aspiration),
    props: futurePropsFor(aspiration),
    surroundingDoodles: futureDoodlesFor(aspiration),
    aura: true,
    seed: signature + seed + 31,
  };

  const skills = analyzeSkillGaps(draft, aspiration);
  const future = generateFuturePersona(draft, aspiration, skills);
  const characterName = archetype.characterName;
  const description = buildCharacterDescription(draft, archetype);

  return {
    archetype,
    characterName,
    description,
    palette,
    avatar,
    futureAvatar,
    future,
    skills,
  };
}

const LEVEL_LABELS = ["Beginner", "Learning", "Building", "Confident", "Advanced"];

export function levelLabel(level: SkillLevel): string {
  return LEVEL_LABELS[level] ?? LEVEL_LABELS[0];
}

function derivePresentLevel(seed: SkillSeed, haystack: Set<string>): SkillLevel {
  const matches = hasAll(haystack, seed.keywords);
  if (matches >= 3) return 2;
  if (matches === 2) return 1;
  if (matches === 1) return 1;
  return 0;
}

export function analyzeSkillGaps(draft: ProfileDraft, aspiration: Aspiration): SkillRow[] {
  const haystack = normalized(draft);
  return aspiration.skills.map((seed) => {
    const present = derivePresentLevel(seed, haystack);
    return {
      skill: seed.skill,
      present,
      target: seed.target,
      targetLabel: seed.targetLabel,
      note: seed.note,
      nextStep: seed.nextStep,
    };
  });
}

export function generateFuturePersona(
  draft: ProfileDraft,
  aspiration: Aspiration,
  skills: SkillRow[],
): FuturePersona {
  const firstName = draft.name.trim().split(/\s+/)[0] || "You";
  const anchor = draft.interests[0] ?? "the things that keep you curious";
  const current = draft.education.trim();
  const vision = draft.vision.trim();
  const targets = skills
    .filter((row) => row.target >= 3)
    .slice(0, 3)
    .map((row) => row.skill.toLowerCase());

  const first = current
    ? `This is an imagined future ${firstName} — not a prediction, and not a memory. In this sketch, the ${current.toLowerCase()} years turned into a few years of deliberate practice: shipping small things, reading widely, and getting honest feedback.`
    : `This is an imagined future ${firstName} — not a prediction, and not a memory. In this sketch, curiosity about ${anchor.toLowerCase()} became a habit of shipping small things, reading widely, and getting honest feedback.`;
  const second = vision
    ? `The vision you wrote — “${vision.length > 160 ? `${vision.slice(0, 157)}…` : vision}” — shapes the work. The day-to-day is quieter than the dream: fewer grand plans, more finished experiments, better questions, and a small circle of people who tell the truth.`
    : `The day-to-day is quieter than the dream: fewer grand plans, more finished experiments, better questions, and a small circle of people who tell the truth. The goal is not to look impressive. It is to be genuinely useful.`;
  const third = targets.length
    ? `By now, ${targets.join(", ")} have moved from “something I should learn” to “something I do on a normal Tuesday.” There is still a long way to go — and that is the point.`
    : `By now, the work has moved from “something I should learn” to “something I do on a normal Tuesday.” There is still a long way to go — and that is the point.`;

  return {
    title: aspiration.futureTitle,
    subtitle: aspiration.tagline,
    bio: `${first}\n\n${second}\n\n${third}`,
    traits: Array.from(
      new Set([
        ...draft.personality.slice(0, 3).map((trait) => trait.toLowerCase()),
        "patient",
        "generous with feedback",
      ]),
    ).slice(0, 5),
    capabilities: skills.map((row) => row.skill),
    motto: MOTTOS[aspiration.icon] ?? MOTTOS.compass,
  };
}

const MOTTOS: Record<string, string> = {
  shield: "Curiosity is a security skill.",
  flask: "Small experiments, honest results.",
  rocket: "Ship the smallest real thing.",
  blueprint: "Make the trade-off visible.",
  palette: "Taste is trained by making.",
  megaphone: "Clarity is a form of care.",
  quill: "Follow the question, not the crowd.",
  compass: "Direction beats speed.",
};

const ACCESSORY_IDS = new Set<string>([
  "round-glasses",
  "square-glasses",
  "headphones",
  "beanie",
  "earrings",
  "lanyard",
  "badge",
]);

const PROP_IDS = new Set<string>(["laptop", "notebook", "coffee", "plant", "tablet"]);

const DOODLE_IDS = new Set<string>([
  "stars",
  "sparkles",
  "code",
  "books",
  "formula",
  "cloud",
  "rocket",
  "flask",
  "chart",
  "quill",
  "bolt",
  "shield",
  "compass",
  "papers",
  "palette",
]);

export function applyUnlocks(spec: AvatarSpec, unlocks: string[]): AvatarSpec {
  const accessories = [...spec.accessories];
  const props = [...spec.props];
  const doodles = [...spec.surroundingDoodles];
  for (const unlock of unlocks) {
    if (ACCESSORY_IDS.has(unlock) && !accessories.includes(unlock as Accessory)) {
      accessories.push(unlock as Accessory);
    } else if (PROP_IDS.has(unlock) && !props.includes(unlock as Prop)) {
      props.push(unlock as Prop);
    } else if (DOODLE_IDS.has(unlock) && !doodles.includes(unlock as SurroundingDoodle)) {
      doodles.push(unlock as SurroundingDoodle);
    }
  }
  return {
    ...spec,
    accessories: accessories.slice(0, 4),
    props: props.slice(0, 4),
    surroundingDoodles: doodles.slice(0, 7),
  };
}

export function aspirationCatalog(): Aspiration[] {
  return ASPIRATIONS;
}
