import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createDemoProfile } from "@/lib/demo";
import {
  createProfileFromDraft,
  regenerateAvatarPair,
  type CreateProfileOptions,
} from "@/lib/engine";
import { greetingFor } from "@/lib/engine/chat";
import {
  clearStoredProfile,
  loadProfile,
  saveProfile,
} from "@/lib/storage";
import type { ChatMessage, Mission, Profile, ProfileDraft } from "@/lib/types";

interface ProfileContextValue {
  profile: Profile | null;
  ready: boolean;
  startProfile: (draft: ProfileDraft, options?: CreateProfileOptions) => Profile;
  loadDemo: () => Profile;
  rebuildProfile: (draft: ProfileDraft) => void;
  chooseAspiration: (aspirationId: string, aspirationTitle: string, vision: string) => void;
  regenerateAvatar: () => void;
  setRemoteAi: (allowed: boolean) => void;
  addMessage: (role: ChatMessage["role"], content: string) => ChatMessage;
  replaceChat: (messages: ChatMessage[]) => void;
  clearChat: () => void;
  completeMission: (mission: Mission) => void;
  deleteProfile: () => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

function makeId(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);
  return `${prefix}-${random}`;
}

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProfile(loadProfile());
    setReady(true);
  }, []);

  const commit = useCallback((next: Profile | null) => {
    setProfile(next);
    if (next) saveProfile(next);
    else clearStoredProfile();
  }, []);

  const startProfile = useCallback(
    (draft: ProfileDraft, options?: CreateProfileOptions) => {
      const next = createProfileFromDraft(draft, options);
      commit(next);
      return next;
    },
    [commit],
  );

  const loadDemo = useCallback(() => {
    const next = createDemoProfile();
    commit(next);
    return next;
  }, [commit]);

  const rebuildProfile = useCallback(
    (draft: ProfileDraft) => {
      setProfile((current) => {
        if (!current) return current;
        const rebuilt = createProfileFromDraft(draft, {
          seed: current.avatarSeed,
          demo: current.demo,
          remoteAi: current.remoteAi,
        });
        const preserved: Profile = {
          ...rebuilt,
          createdAt: current.createdAt,
          chat: current.chat,
        };
        saveProfile(preserved);
        return preserved;
      });
    },
    [],
  );

  const chooseAspiration = useCallback(
    (aspirationId: string, aspirationTitle: string, vision: string) => {
      setProfile((current) => {
        if (!current) return current;
        const draft: ProfileDraft = {
          ...current,
          aspirationId,
          aspirationTitle,
          vision,
        };
        const rebuilt = createProfileFromDraft(draft, {
          seed: current.avatarSeed,
          demo: current.demo,
          remoteAi: current.remoteAi,
        });
        const next: Profile = {
          ...rebuilt,
          createdAt: current.createdAt,
          chat: current.chat,
          completedMissions: current.aspirationId === aspirationId ? current.completedMissions : [],
        };
        next.xp = next.missions
          .filter((mission) => next.completedMissions.includes(mission.id))
          .reduce((total, mission) => total + mission.xp, 0);
        saveProfile(next);
        return next;
      });
    },
    [],
  );

  const regenerateAvatar = useCallback(() => {
    setProfile((current) => {
      if (!current) return current;
      const nextSeed = current.avatarSeed + 1;
      const pair = regenerateAvatarPair(current, nextSeed);
      const next = { ...current, ...pair };
      saveProfile(next);
      return next;
    });
  }, []);

  const setRemoteAi = useCallback((allowed: boolean) => {
    setProfile((current) => {
      if (!current) return current;
      const next = { ...current, remoteAi: allowed };
      saveProfile(next);
      return next;
    });
  }, []);

  const addMessage = useCallback(
    (role: ChatMessage["role"], content: string) => {
      const message: ChatMessage = {
        id: makeId("msg"),
        role,
        content,
        at: new Date().toISOString(),
      };
      setProfile((current) => {
        if (!current) return current;
        const next = { ...current, chat: [...current.chat, message] };
        saveProfile(next);
        return next;
      });
      return message;
    },
    [],
  );

  const replaceChat = useCallback((messages: ChatMessage[]) => {
    setProfile((current) => {
      if (!current) return current;
      const next = { ...current, chat: messages };
      saveProfile(next);
      return next;
    });
  }, []);

  const clearChat = useCallback(() => {
    setProfile((current) => {
      if (!current) return current;
      const next: Profile = {
        ...current,
        chat: [
          {
            id: makeId("greeting"),
            role: "future",
            content: greetingFor(current),
            at: new Date().toISOString(),
          },
        ],
      };
      saveProfile(next);
      return next;
    });
  }, []);

  const completeMission = useCallback((mission: Mission) => {
    setProfile((current) => {
      if (!current || current.completedMissions.includes(mission.id)) return current;
      const next: Profile = {
        ...current,
        completedMissions: [...current.completedMissions, mission.id],
        xp: current.xp + mission.xp,
      };
      saveProfile(next);
      return next;
    });
  }, []);

  const deleteProfile = useCallback(() => {
    commit(null);
  }, [commit]);

  const value = useMemo<ProfileContextValue>(
    () => ({
      profile,
      ready,
      startProfile,
      loadDemo,
      rebuildProfile,
      chooseAspiration,
      regenerateAvatar,
      setRemoteAi,
      addMessage,
      replaceChat,
      clearChat,
      completeMission,
      deleteProfile,
    }),
    [
      profile,
      ready,
      startProfile,
      loadDemo,
      rebuildProfile,
      chooseAspiration,
      regenerateAvatar,
      setRemoteAi,
      addMessage,
      replaceChat,
      clearChat,
      completeMission,
      deleteProfile,
    ],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile(): ProfileContextValue {
  const context = useContext(ProfileContext);
  if (!context) throw new Error("useProfile must be used inside ProfileProvider");
  return context;
}
