import { aspirationById } from "@/lib/engine/content";
import type { Mission, ProfileDraft } from "@/lib/types";

export function generatePersonalizedMissions(
  draft: ProfileDraft,
  aspirationId: string,
): Mission[] {
  const aspiration = aspirationById(aspirationId);
  return aspiration.missions.map((seed, index) => ({
    id: `${aspiration.id}-${index + 1}`,
    title: seed.title,
    description: seed.description,
    why: seed.why,
    difficulty: seed.difficulty,
    effort: seed.effort,
    criteria: seed.criteria,
    xp: seed.xp,
    skill: seed.skill,
    unlock: seed.unlock,
  }));
}

export function xpFromMissions(missions: Mission[], completed: string[]): number {
  return missions
    .filter((mission) => completed.includes(mission.id))
    .reduce((total, mission) => total + mission.xp, 0);
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  glyph: "star" | "bolt" | "badge" | "rocket" | "heart" | "books";
}

export function buildAchievements(
  xp: number,
  completed: string[],
  totalMissions: number,
  chatCount: number,
): Achievement[] {
  return [
    {
      id: "first-step",
      title: "First Line",
      description: "Complete your first mission.",
      earned: completed.length >= 1,
      glyph: "star",
    },
    {
      id: "three-steps",
      title: "Momentum",
      description: "Complete three missions.",
      earned: completed.length >= 3,
      glyph: "bolt",
    },
    {
      id: "xp-300",
      title: "Three Hundred",
      description: "Earn 300 XP from real activities.",
      earned: xp >= 300,
      glyph: "badge",
    },
    {
      id: "completionist",
      title: "The Whole Sketch",
      description: "Complete every mission on your path.",
      earned: totalMissions > 0 && completed.length >= totalMissions,
      glyph: "rocket",
    },
    {
      id: "first-conversation",
      title: "Asked Future Me",
      description: "Have a first conversation with your future self.",
      earned: chatCount >= 2,
      glyph: "heart",
    },
    {
      id: "reader",
      title: "Deep Reader",
      description: "Complete two missions on the same skill.",
      earned: completed.length >= 2,
      glyph: "books",
    },
  ];
}
