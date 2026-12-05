export type Difficulty = "gentle" | "focused" | "stretch";

export type SkillLevel = 0 | 1 | 2 | 3 | 4;

export type Expression = "curious" | "warm" | "hopeful" | "confident" | "focused";

export type HairStyle = "curly" | "short" | "bob" | "bun" | "long" | "wavy";

export type OutfitStyle = "hoodie" | "blazer" | "labcoat" | "turtleneck" | "jacket";

export type Accessory =
  | "round-glasses"
  | "square-glasses"
  | "headphones"
  | "beanie"
  | "earrings"
  | "lanyard"
  | "badge";

export type Prop = "laptop" | "notebook" | "coffee" | "plant" | "tablet";

export type SurroundingDoodle =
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

export interface AvatarSpec {
  characterName: string;
  personality: string[];
  expression: Expression;
  outfit: OutfitStyle;
  outfitColor: string;
  skinTone: string;
  hairStyle: HairStyle;
  hairColor: string;
  accessories: Accessory[];
  props: Prop[];
  surroundingDoodles: SurroundingDoodle[];
  colorPalette: string[];
  aura: boolean;
  visualStyle: string;
  seed: number;
}

export interface ProfileDraft {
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
  aspirationTitle: string;
  vision: string;
}

export interface SkillRow {
  skill: string;
  present: SkillLevel;
  target: SkillLevel;
  targetLabel: string;
  note: string;
  nextStep: string;
}

export interface MissionUnlock {
  type: "accessory" | "prop" | "doodle";
  id: string;
  label: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  why: string;
  difficulty: Difficulty;
  effort: string;
  criteria: string;
  xp: number;
  skill: string;
  unlock: MissionUnlock;
}

export interface FuturePersona {
  title: string;
  subtitle: string;
  bio: string;
  traits: string[];
  capabilities: string[];
  motto: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "future";
  content: string;
  at: string;
}

export interface Profile extends ProfileDraft {
  version: 1;
  createdAt: string;
  avatarSeed: number;
  consent: boolean;
  remoteAi: boolean;
  avatar: AvatarSpec;
  futureAvatar: AvatarSpec;
  future: FuturePersona;
  skillsView: SkillRow[];
  missions: Mission[];
  completedMissions: string[];
  xp: number;
  chat: ChatMessage[];
  demo: boolean;
}

export interface LevelInfo {
  level: number;
  name: string;
  floor: number;
  ceiling: number | null;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, name: "First Sketch", floor: 0, ceiling: 120 },
  { level: 2, name: "Doodle Apprentice", floor: 120, ceiling: 300 },
  { level: 3, name: "Line Work", floor: 300, ceiling: 560 },
  { level: 4, name: "Shading", floor: 560, ceiling: 900 },
  { level: 5, name: "Future Self", floor: 900, ceiling: null },
];

export function levelForXp(xp: number): LevelInfo {
  return (
    [...LEVELS].reverse().find((entry) => xp >= entry.floor) ?? LEVELS[0]
  );
}
