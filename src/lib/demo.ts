import { replyAsFutureSelf } from "@/lib/engine/chat";
import { createProfileFromDraft } from "@/lib/engine";
import type { Profile, ProfileDraft } from "@/lib/types";

export const DEMO_DRAFT: ProfileDraft = {
  name: "Alex",
  personality: ["Curious", "Analytical", "Creative", "Ambitious", "Introverted"],
  interests: ["AI", "Cybersecurity", "Research", "Technology"],
  hobbies:
    "Reading sci-fi, breaking tiny scripts on purpose, and sketching interfaces in a battered notebook",
  education: "Master's student in AI & Information Security",
  skills: ["Python", "Prompt analysis", "Research reading", "Basic cryptography"],
  projects: "A phishing-awareness quiz for classmates; a small LLM prompt playground.",
  experience: "Two years of part-time IT support and a research assistant term.",
  description: "I like making confusing systems legible — and slightly safer.",
  aspirationId: "ai-security-researcher",
  aspirationTitle: "AI Security Researcher",
  vision:
    "In 3–5 years I want to publish practical research on LLM security and help small teams ship safer AI products.",
};

const DEMO_QUESTION =
  "I'm doing a master's in AI and Information Security. I want to become an AI security researcher. What should I focus on?";

export function createDemoProfile(): Profile {
  const profile = createProfileFromDraft(DEMO_DRAFT, {
    seed: 7,
    demo: true,
    completedMissions: ["ai-security-researcher-1", "ai-security-researcher-2"],
    remoteAi: false,
  });
  const now = new Date().toISOString();
  profile.chat.push(
    {
      id: `demo-question-${Date.now()}`,
      role: "user",
      content: DEMO_QUESTION,
      at: now,
    },
    {
      id: `demo-answer-${Date.now()}`,
      role: "future",
      content: replyAsFutureSelf(profile, DEMO_QUESTION),
      at: now,
    },
  );
  return profile;
}
