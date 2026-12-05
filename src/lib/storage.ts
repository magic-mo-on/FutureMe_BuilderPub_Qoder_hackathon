import type { Profile } from "@/lib/types";

const STORAGE_KEY = "future-me.profile.v1";

function isProfile(value: unknown): value is Profile {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<Profile>;
  return (
    candidate.version === 1 &&
    typeof candidate.name === "string" &&
    typeof candidate.aspirationId === "string" &&
    !!candidate.avatar &&
    Array.isArray(candidate.missions) &&
    Array.isArray(candidate.chat) &&
    Array.isArray(candidate.completedMissions)
  );
}

export function loadProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isProfile(parsed)) return null;
    return {
      ...parsed,
      avatarSeed: parsed.avatarSeed ?? 0,
      remoteAi: parsed.remoteAi ?? false,
      demo: parsed.demo ?? false,
    };
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Storage may be unavailable (private mode); the session still works in memory.
  }
}

export function clearStoredProfile(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function downloadProfile(profile: Profile): void {
  const blob = new Blob([JSON.stringify(profile, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "future-me-profile.json";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
