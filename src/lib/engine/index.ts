import {
  analyzeSkillGaps,
  analyzeUserProfile,
  applyUnlocks,
  aspirationCatalog,
  PALETTES,
} from "@/lib/engine/analyze";
import { greetingFor, replyAsFutureSelf } from "@/lib/engine/chat";
import { aspirationById } from "@/lib/engine/content";
import { generatePersonalizedMissions, xpFromMissions } from "@/lib/engine/missions";
import type { AvatarSpec, Profile, ProfileDraft } from "@/lib/types";

export interface CreateProfileOptions {
  seed?: number;
  demo?: boolean;
  completedMissions?: string[];
  remoteAi?: boolean;
}

export function createProfileFromDraft(
  draft: ProfileDraft,
  options: CreateProfileOptions = {},
): Profile {
  const seed = options.seed ?? 0;
  const analysis = analyzeUserProfile(draft, seed);
  const missions = generatePersonalizedMissions(draft, draft.aspirationId);
  const completedMissions = (options.completedMissions ?? []).filter((id) =>
    missions.some((mission) => mission.id === id),
  );
  const profile: Profile = {
    ...draft,
    version: 1,
    createdAt: new Date().toISOString(),
    avatarSeed: seed,
    consent: true,
    remoteAi: options.remoteAi ?? false,
    avatar: analysis.avatar,
    futureAvatar: analysis.futureAvatar,
    future: analysis.future,
    skillsView: analysis.skills,
    missions,
    completedMissions,
    xp: xpFromMissions(missions, completedMissions),
    chat: [],
    demo: options.demo ?? false,
  };
  profile.chat = [
    {
      id: `greeting-${Date.now()}`,
      role: "future",
      content: greetingFor(profile),
      at: new Date().toISOString(),
    },
  ];
  return profile;
}

export function analyzeUserProfileSummary(draft: ProfileDraft) {
  const analysis = analyzeUserProfile(draft);
  return {
    characterName: analysis.characterName,
    description: analysis.description,
    traits: analysis.archetype.personality,
  };
}

export function generateDoodleAvatar(profile: Profile): AvatarSpec {
  return applyUnlocks(profile.avatar, profile.missions
    .filter((mission) => profile.completedMissions.includes(mission.id))
    .map((mission) => mission.unlock.id));
}

export function generateFutureAvatar(profile: Profile): AvatarSpec {
  return profile.futureAvatar;
}

export function generateFuturePersona(profile: Profile) {
  return profile.future;
}

export function analyzeSkillGapsFor(profile: Profile) {
  return analyzeSkillGaps(profile, aspirationById(profile.aspirationId));
}

export function generatePersonalizedMissionsFor(profile: Profile) {
  return generatePersonalizedMissions(profile, profile.aspirationId);
}

export function regenerateAvatarPair(
  profile: Profile,
  seed: number,
): Pick<Profile, "avatar" | "futureAvatar" | "avatarSeed"> {
  const analysis = analyzeUserProfile(profile, seed);
  return { avatar: analysis.avatar, futureAvatar: analysis.futureAvatar, avatarSeed: seed };
}

export function unlockedIds(profile: Profile): string[] {
  return profile.missions
    .filter((mission) => profile.completedMissions.includes(mission.id))
    .map((mission) => mission.unlock.id);
}

export { replyAsFutureSelf, aspirationCatalog, PALETTES };
