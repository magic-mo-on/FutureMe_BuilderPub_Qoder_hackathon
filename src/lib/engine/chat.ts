import { aspirationById } from "@/lib/engine/content";
import { levelForXp, type Mission, type Profile, type SkillRow } from "@/lib/types";

type Intent =
  | "greeting"
  | "focus"
  | "gaps"
  | "learn"
  | "project"
  | "mistakes"
  | "direction"
  | "stuck"
  | "plan"
  | "resources"
  | "gratitude"
  | "support"
  | "general";

function detectIntent(message: string): Intent {
  const text = message.toLowerCase();
  if (/(^|\b)(hi|hello|hey|yo|good morning|good evening)\b/.test(text)) return "greeting";
  if (/(thank|thanks|appreciate|helpful)/.test(text)) return "gratitude";
  if (/(depress|anxious|anxiety|panic|hopeless|burn(ed)? out|crisis|suicid|self-harm)/.test(text)) {
    return "support";
  }
  if (/(stuck|overwhelm|tired|exhaust|motivat|discourag|afraid|scared|doubt|procrastinat)/.test(text)) {
    return "stuck";
  }
  if (/(this week|focus|priorit|first step|start with)/.test(text)) return "focus";
  if (/(missing|gap|weak|improve|lacking)/.test(text)) return "gaps";
  if (/(learn|study|start|begin|foundation|basics)/.test(text)) return "learn";
  if (/(project|build|portfolio|ship|publish)/.test(text)) return "project";
  if (/(mistake|avoid|pitfall|trap|wrong)/.test(text)) return "mistakes";
  if (/(right direction|on track|progress|doing well|too late|behind)/.test(text)) return "direction";
  if (/(plan|roadmap|months|year|timeline|steps)/.test(text)) return "plan";
  if (/(book|paper|course|resource|read|watch)/.test(text)) return "resources";
  return "general";
}

function firstNameOf(profile: Profile): string {
  return profile.name.trim().split(/\s+/)[0] || "friend";
}

function gapRows(profile: Profile): SkillRow[] {
  return [...profile.skillsView].sort((a, b) => b.target - b.present - (a.target - a.present));
}

function topGaps(profile: Profile, count = 2): SkillRow[] {
  return gapRows(profile)
    .filter((row) => row.present < row.target)
    .slice(0, count);
}

function nextMission(profile: Profile): Mission | undefined {
  return profile.missions.find((mission) => !profile.completedMissions.includes(mission.id));
}

function missionBySkill(profile: Profile, skill: string): Mission | undefined {
  return profile.missions.find(
    (mission) => mission.skill === skill && !profile.completedMissions.includes(mission.id),
  );
}

function levelNote(profile: Profile): string {
  const info = levelForXp(profile.xp);
  return `${profile.completedMissions.length} mission${profile.completedMissions.length === 1 ? "" : "s"} done, ${profile.xp} XP — level ${info.level}, “${info.name}”.`;
}

function projectIdea(profile: Profile): string {
  const aspiration = aspirationById(profile.aspirationId);
  switch (aspiration.icon) {
    case "shield":
      return "a small prompt-injection test bench: ten crafted attacks, a results table, and a one-page finding";
    case "flask":
      return "a reproduction notebook of one small published result, with your failed attempts left in";
    case "rocket":
      return "a one-screen clickable prototype of your core loop, tested with five real people";
    case "blueprint":
      return "a one-page design doc plus a reference implementation of one service boundary";
    case "palette":
      return "a tiny generative toy with one obvious interaction and one moment of surprise";
    case "megaphone":
      return "a 15-prompt evaluation harness for one AI feature, with a simple scoring rubric";
    case "quill":
      return "a small pilot study and a 700-word public note about what you actually found";
    default:
      return "one Friday-sized artefact: finished, visible, and small enough to actually complete";
  }
}

function focusAnswer(profile: Profile): string {
  const gap = topGaps(profile, 1)[0];
  const mission = nextMission(profile);
  const interest = profile.interests[0]?.toLowerCase() ?? "your main interest";
  const lines = [
    `With “${profile.aspirationTitle}” as the target, this week should be boring on purpose.`,
    mission
      ? `1. ${mission.title} — ${mission.criteria}`
      : `1. Pick the smallest unfinished idea and give it one full hour.`,
    gap ? `2. ${gap.skill}: ${gap.nextStep}` : `2. Revisit one skill you already started and make it visible.`,
    `3. Protect one 45-minute block for ${interest}. No new tabs, no new tools.`,
    "The trick isn't doing more. It's finishing one small thing you can show someone on Friday.",
  ];
  return lines.join("\n\n");
}

function gapsAnswer(profile: Profile): string {
  const gaps = topGaps(profile, 3);
  if (gaps.length === 0) {
    return `Honestly? You've listed a full set of skills already. The gap now is proof, not knowledge: pick the skill you talk about most and make something public with it.`;
  }
  const detail = gaps
    .map(
      (gap) =>
        `• ${gap.skill} — you're at ${["Beginner", "Learning", "Building", "Confident", "Advanced"][gap.present]}, target is ${gap.targetLabel}. Next move: ${gap.nextStep}`,
    )
    .join("\n");
  return `I'd resist the urge to fix everything at once. From what you wrote, these are the gaps that actually matter:\n\n${detail}\n\nPick the one attached to your current mission. Momentum beats coverage.`;
}

function learnAnswer(profile: Profile): string {
  const gap = topGaps(profile, 1)[0];
  if (!gap) {
    return `You already have the foundations. What's missing is a forcing function: commit to explaining ${profile.interests[0]?.toLowerCase() ?? "your topic"} to someone in two weeks and build the thing that lets you do it.`;
  }
  const mission = missionBySkill(profile, gap.skill) ?? nextMission(profile);
  return `If I could restart from where you are, I'd start with ${gap.skill.toLowerCase()}.\n\nSpecifically: read two credible sources, rebuild one tiny example by hand, then write ten lines about what surprised you. That's it — no 40-hour course.\n\nLearning that doesn't produce an artefact tends to evaporate.${mission ? ` Your first concrete step is “${mission.title}”: ${mission.criteria}` : ""}`;
}

function projectAnswer(profile: Profile): string {
  const gap = topGaps(profile, 1)[0];
  return `Build this: ${projectIdea(profile)}.\n\nWhy this one: it forces ${gap ? gap.skill.toLowerCase() : "the skill you keep postponing"} to become real, and it's small enough to finish.\n\nConstraints to keep it honest:\n• Time-box it to one week.\n• Write the question before the code.\n• Publish it even if it's rough — a repo or a post with limitations.\n\nA finished small thing teaches more than a perfect plan.`;
}

function mistakesAnswer(profile: Profile): string {
  const traits = profile.personality.map((trait) => trait.toLowerCase());
  const pitfalls: string[] = [];
  if (traits.includes("ambitious")) {
    pitfalls.push("Confusing motion with progress — collecting courses and plans instead of finishing one artefact.");
  }
  if (traits.includes("curious")) {
    pitfalls.push("Opening five doors and walking through none. Curiosity needs a closing ritual.");
  }
  if (traits.includes("creative")) {
    pitfalls.push("Polishing before showing. The first audience should see version 0.5, not 0.95.");
  }
  if (traits.includes("analytical")) {
    pitfalls.push("Waiting for certainty before acting. Certainty arrives after the first experiment, not before.");
  }
  if (traits.includes("introverted")) {
    pitfalls.push("Keeping the work invisible. Quiet is fine; hidden is a career tax.");
  }
  if (pitfalls.length === 0) {
    pitfalls.push("Optimising the plan instead of shipping the first version.");
    pitfalls.push("Measuring yourself against someone else's timeline.");
  }
  return `The trap I'd watch for in your case:\n\n${pitfalls.map((item) => `• ${item}`).join("\n")}\n\nYou don't need to fix all of them. Pick the one that sounded most like this month, and design one small rule against it.`;
}

function directionAnswer(profile: Profile): string {
  const hasArtifact = profile.completedMissions.length > 0;
  const mission = nextMission(profile);
  return `The honest signal isn't how inspired you feel — it's whether you have something to show from the last two weeks.\n\nRight now: ${levelNote(profile)}${hasArtifact ? ". That is real evidence, not vibes." : ". That's a blank page, which is fine — just information."}\n\nA quick self-check: can you point to one artefact, note, or finished experiment from the last 14 days?\n\n${hasArtifact ? "If yes, direction is fine. Keep the cadence and raise the difficulty slightly." : "If not, you're not off track — you're just missing a cadence. Shrink the step until it's embarrassing to skip."}${mission ? `\n\nNext one: “${mission.title}” (${mission.effort}).` : ""}`;
}

function stuckAnswer(profile: Profile): string {
  const mission = nextMission(profile);
  const step = mission
    ? `the 20-minute version of “${mission.title}” — just the first physical action, not the whole thing`
    : "one 20-minute action toward the thing you've been avoiding";
  return `I hear you, ${firstNameOf(profile)}. Motivation is not a prerequisite; it's usually a side effect of starting.\n\nDon't try to feel better first. Do ${step}.\n\nIf even that feels heavy, make it 5 minutes, then stop on purpose. Stopping on purpose is allowed — it keeps the door open. And if this feels bigger than a motivation dip, talk to a real person you trust. I'm a sketch of a direction, not a replacement for support.`;
}

function planAnswer(profile: Profile): string {
  const aspiration = aspirationById(profile.aspirationId);
  const gaps = topGaps(profile, 2).map((row) => row.skill.toLowerCase());
  const missions = profile.missions.filter((mission) => !profile.completedMissions.includes(mission.id));
  const phaseOne = missions[0]?.title ?? "one foundation mission";
  const phaseTwo = missions[1]?.title ?? "one build mission";
  const phaseThree = missions[missions.length - 1]?.title ?? "one public artefact";
  return `A realistic sketch for ${aspiration.title.toLowerCase()} — not a promise, just a direction:\n\nWeeks 1–2 — Foundation. Finish “${phaseOne}” and read two sources on ${gaps[0] ?? "the core skill"}. Aim for understanding, not polish.\n\nWeeks 3–6 — Build. “${phaseTwo}”, plus one small experiment you can show. This is where most people quit; the bar is simply to keep going.\n\nWeeks 7–10 — Publish. “${phaseThree}”, then one honest write-up with limitations.\n\nAfter that, review: what did you finish, what did you avoid, and what question is now more interesting? Repeat with a harder question.`;
}

function resourcesAnswer(profile: Profile): string {
  const gap = topGaps(profile, 1)[0];
  return `For ${gap ? gap.skill.toLowerCase() : profile.aspirationTitle.toLowerCase()}, I'd use a 2-1-1 rule:\n\n• 2 primary sources (papers, official docs) — read with a pen.\n• 1 hands-on exercise — rebuild something small.\n• 1 conversation or community post — test your understanding out loud.\n\nSkip the passive video rabbit hole this week. If a resource doesn't produce notes or an artefact, it's entertainment, not training — and that's fine, just call it what it is.`;
}

function greetingAnswer(profile: Profile): string {
  const mission = nextMission(profile);
  return `Hey, ${firstNameOf(profile)}. I'm the imagined version of you who kept going after “${profile.aspirationTitle}” — not a prediction, just a direction to walk toward.\n\n${levelNote(profile)}\n\n${mission ? `If you only do one thing this week: “${mission.title}” — ${mission.criteria}` : "You've finished everything on the current path. Time to choose a harder question."}\n\nWhat's actually on your mind today?`;
}

function supportAnswer(profile: Profile): string {
  return `I'm glad you said that out loud, ${firstNameOf(profile)}. I'm a doodle of a possible future — I can't be the support you need for something this heavy.\n\nPlease talk to someone real: a friend, a mentor, or a professional. That's not a detour from your goals; it's part of taking them seriously.\n\nWhen you're ready, we can shrink the plan back down to one kind, tiny step. No pressure to be impressive here.`;
}

function generalAnswer(profile: Profile, message: string): string {
  const gap = topGaps(profile, 1)[0];
  const mission = nextMission(profile);
  const topic = message.trim().replace(/[?.!]+$/, "");
  const echo = topic.length > 60 ? `${topic.slice(0, 57)}…` : topic;
  return `Let's make “${echo}” concrete instead of abstract.\n\nFrom what you've told me, the highest-leverage move is ${gap ? `working on ${gap.skill.toLowerCase()}: ${gap.nextStep}` : "turning the latest idea into one finished artefact"}.\n\n${mission ? `Your current mission, “${mission.title}”, already points at that. Give it ${mission.effort} this week.` : "Pick one 45-minute block, finish something small, and tell me what surprised you."}\n\nAnd one question back: what would “done” actually look like for this, in a way you could show someone?`;
}

export function replyAsFutureSelf(
  profile: Profile,
  message: string,
): string {
  const intent = detectIntent(message);
  switch (intent) {
    case "greeting":
      return greetingAnswer(profile);
    case "focus":
      return focusAnswer(profile);
    case "gaps":
      return gapsAnswer(profile);
    case "learn":
      return learnAnswer(profile);
    case "project":
      return projectAnswer(profile);
    case "mistakes":
      return mistakesAnswer(profile);
    case "direction":
      return directionAnswer(profile);
    case "stuck":
      return stuckAnswer(profile);
    case "plan":
      return planAnswer(profile);
    case "resources":
      return resourcesAnswer(profile);
    case "support":
      return supportAnswer(profile);
    case "gratitude":
      return `Anytime, ${firstNameOf(profile)}. Now go make the next small thing real — then come back and tell me what you learned.`;
    default:
      return generalAnswer(profile, message);
  }
}

export function greetingFor(profile: Profile): string {
  return greetingAnswer(profile);
}

export const SUGGESTED_PROMPTS = [
  "What should I focus on this week?",
  "What skills am I missing?",
  "What would you learn first?",
  "What project should I build?",
  "What mistakes should I avoid?",
  "Am I moving in the right direction?",
] as const;
