import type { Profile } from "@/lib/types";

interface RemotePayload {
  message: string;
  history: { role: "user" | "future"; content: string }[];
  profile: {
    name: string;
    aspirationTitle: string;
    personality: string[];
    interests: string[];
    skills: string[];
    education: string;
    vision: string;
    gaps: { skill: string; present: string; target: string }[];
    nextMission: string | null;
    level: number;
  };
}

function buildPayload(profile: Profile, message: string): RemotePayload {
  const levels = ["Beginner", "Learning", "Building", "Confident", "Advanced"];
  return {
    message,
    history: profile.chat.slice(-8).map((entry) => ({
      role: entry.role,
      content: entry.content.slice(0, 2000),
    })),
    profile: {
      name: profile.name,
      aspirationTitle: profile.aspirationTitle,
      personality: profile.personality,
      interests: profile.interests,
      skills: profile.skills,
      education: profile.education,
      vision: profile.vision,
      gaps: profile.skillsView
        .filter((row) => row.present < row.target)
        .slice(0, 3)
        .map((row) => ({
          skill: row.skill,
          present: levels[row.present],
          target: row.targetLabel,
        })),
      nextMission:
        profile.missions.find(
          (mission) => !profile.completedMissions.includes(mission.id),
        )?.title ?? null,
      level: profile.xp,
    },
  };
}

/**
 * Asks the site's server-side AI route first. Returns null whenever the remote
 * service is absent, unconfigured, slow, or sends an unexpected shape, so the
 * caller can fall back to the local doodle brain without breaking the chat.
 */
export async function requestRemoteReply(
  profile: Profile,
  message: string,
): Promise<string | null> {
  if (!profile.remoteAi) return null;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch("/functions/v1/app/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildPayload(profile, message)),
      signal: controller.signal,
      credentials: "same-origin",
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (!data || typeof data !== "object") return null;
    const candidate = data as { ok?: unknown; reply?: unknown };
    if (candidate.ok !== true || typeof candidate.reply !== "string") return null;
    const reply = candidate.reply.trim();
    return reply.length > 0 ? reply.slice(0, 5000) : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}
