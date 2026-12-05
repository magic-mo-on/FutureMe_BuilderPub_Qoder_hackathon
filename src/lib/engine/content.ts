import type { Difficulty, MissionUnlock, SkillLevel } from "@/lib/types";

export interface TraitOption {
  label: string;
  glyph:
    | "eye"
    | "chart"
    | "spark"
    | "compass"
    | "moon"
    | "sun"
    | "bolt"
    | "heart";
}

export const PERSONALITY_OPTIONS: TraitOption[] = [
  { label: "Curious", glyph: "eye" },
  { label: "Analytical", glyph: "chart" },
  { label: "Creative", glyph: "spark" },
  { label: "Adventurous", glyph: "compass" },
  { label: "Introverted", glyph: "moon" },
  { label: "Extroverted", glyph: "sun" },
  { label: "Ambitious", glyph: "bolt" },
  { label: "Empathetic", glyph: "heart" },
];

export interface InterestOption {
  label: string;
  glyph: "ai" | "tech" | "research" | "design" | "startup" | "science" | "art" | "business" | "sports";
}

export const INTEREST_OPTIONS: InterestOption[] = [
  { label: "AI", glyph: "ai" },
  { label: "Technology", glyph: "tech" },
  { label: "Research", glyph: "research" },
  { label: "Design", glyph: "design" },
  { label: "Entrepreneurship", glyph: "startup" },
  { label: "Science", glyph: "science" },
  { label: "Art", glyph: "art" },
  { label: "Business", glyph: "business" },
  { label: "Sports", glyph: "sports" },
];

export interface Archetype {
  id: string;
  characterName: string;
  personality: string[];
  interests: string[];
  palette: string[];
  blurb: string;
}

export const ARCHETYPES: Archetype[] = [
  {
    id: "curious-architect",
    characterName: "The Curious Architect",
    personality: ["curious", "analytical", "creative"],
    interests: ["ai", "technology", "research", "programming"],
    palette: ["lavender", "sky", "peach"],
    blurb:
      "A thoughtful explorer who loves understanding how things work. Usually found with a notebook, three unfinished projects, and a suspicious number of browser tabs.",
  },
  {
    id: "midnight-maker",
    characterName: "The Midnight Maker",
    personality: ["creative", "introverted", "curious"],
    interests: ["design", "art", "technology", "programming"],
    palette: ["lavender", "rose", "butter"],
    blurb:
      "Builds strange little things after dark and calls it research. Has strong opinions about typography and keeps a folder of half-finished ideas just in case.",
  },
  {
    id: "trailblazer",
    characterName: "The Trailblazer",
    personality: ["adventurous", "ambitious", "extroverted"],
    interests: ["entrepreneurship", "business", "sports"],
    palette: ["peach", "butter", "sky"],
    blurb:
      "Runs toward the thing everyone else is still discussing. Collects momentum, mentors, and slightly-too-early ideas — then turns them into something real.",
  },
  {
    id: "quiet-explorer",
    characterName: "The Quiet Explorer",
    personality: ["introverted", "empathetic", "curious"],
    interests: ["science", "research", "reading"],
    palette: ["sage", "sky", "lavender"],
    blurb:
      "Notices the details other people walk past. Happiest with a good question, a quiet corner, and enough time to follow a thought all the way through.",
  },
  {
    id: "signal-seeker",
    characterName: "The Signal Seeker",
    personality: ["analytical", "curious", "ambitious"],
    interests: ["cybersecurity", "technology", "ai", "programming"],
    palette: ["sky", "lavender", "sage"],
    blurb:
      "Finds the pattern hiding inside the noise. Reads the fine print, probes the edge cases, and quietly enjoys being the person who spotted it first.",
  },
  {
    id: "story-alchemist",
    characterName: "The Story Alchemist",
    personality: ["creative", "empathetic", "extroverted"],
    interests: ["art", "design", "business"],
    palette: ["rose", "peach", "lavender"],
    blurb:
      "Turns messy feelings into clear, beautiful things. Mixes colors, stories, and people until something clicks — then makes it look effortless.",
  },
  {
    id: "systems-gardener",
    characterName: "The Systems Gardener",
    personality: ["analytical", "empathetic", "ambitious"],
    interests: ["science", "research", "business"],
    palette: ["sage", "butter", "sky"],
    blurb:
      "Thinks in systems and tends them patiently. Believes the best ideas grow slowly, with good notes, honest feedback, and a little sunlight.",
  },
  {
    id: "connector",
    characterName: "The Connector",
    personality: ["extroverted", "empathetic", "adventurous"],
    interests: ["business", "entrepreneurship", "design"],
    palette: ["peach", "sky", "butter"],
    blurb:
      "The person who introduces two strangers and changes both their weeks. Keeps a running list of people, projects, and possibilities worth connecting.",
  },
];

export type AspirationIcon =
  | "shield"
  | "flask"
  | "rocket"
  | "blueprint"
  | "palette"
  | "megaphone"
  | "quill"
  | "compass";

export interface SkillSeed {
  skill: string;
  target: SkillLevel;
  targetLabel: string;
  note: string;
  nextStep: string;
  keywords: string[];
}

export interface MissionSeed {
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

export interface Aspiration {
  id: string;
  title: string;
  short: string;
  tagline: string;
  icon: AspirationIcon;
  blurb: string;
  futureTitle: string;
  skills: SkillSeed[];
  missions: MissionSeed[];
}

export const ASPIRATIONS: Aspiration[] = [
  {
    id: "ai-security-researcher",
    title: "AI Security Researcher",
    short: "AI Security",
    tagline: "Make intelligent systems trustworthy.",
    icon: "shield",
    blurb:
      "Red-team models, map emerging threats, and turn messy AI risk into clear, testable research.",
    futureTitle: "The AI Security Researcher",
    skills: [
      {
        skill: "LLM security",
        target: 4,
        targetLabel: "Advanced practitioner",
        note: "Prompt injection, data exfiltration, and guardrail design stop being theory.",
        nextStep: "Build one small prompt-injection test and document the results.",
        keywords: ["security", "cyber", "prompt", "llm", "injection"],
      },
      {
        skill: "Adversarial ML",
        target: 3,
        targetLabel: "Fluent experimenter",
        note: "You can reason about how models break, not just why they work.",
        nextStep: "Recreate one known attack on a small open model.",
        keywords: ["ai", "ml", "machine learning", "model", "adversarial"],
      },
      {
        skill: "Research & writing",
        target: 3,
        targetLabel: "Independent research capability",
        note: "A finding only matters when it is clear, reproducible, and shared.",
        nextStep: "Summarise three papers with one unanswered question each.",
        keywords: ["research", "paper", "writing", "thesis"],
      },
      {
        skill: "Experiment design",
        target: 3,
        targetLabel: "Reliable, repeatable experiments",
        note: "Good experiments are boring in the best possible way.",
        nextStep: "Write a one-page protocol before you touch the code.",
        keywords: ["research", "experiment", "python", "data"],
      },
      {
        skill: "Secure engineering",
        target: 3,
        targetLabel: "Applied expertise",
        note: "You ship small tools that are safe by default.",
        nextStep: "Add basic input validation and logging to your test rig.",
        keywords: ["programming", "python", "code", "engineering", "developer"],
      },
    ],
    missions: [
      {
        title: "Map the LLM threat landscape",
        description:
          "Pick the ten AI security risks you hear about most and rewrite each one in your own words, with a real-world example.",
        why: "You cannot defend a threat you can only name. This turns the reading list into a mental map.",
        difficulty: "gentle",
        effort: "45–60 min",
        criteria: "A one-page threat map, in your own words, with one example per risk.",
        xp: 40,
        skill: "LLM security",
        unlock: { type: "doodle", id: "shield", label: "Shield doodle" },
      },
      {
        title: "Build a tiny prompt-injection test rig",
        description:
          "Create a small script that sends ten crafted prompts to a model and logs which ones slip past your guardrails.",
        why: "Hands-on evidence beats opinion. This becomes the seed of your research portfolio.",
        difficulty: "focused",
        effort: "2–3 hours",
        criteria: "A working repo or notebook: ten prompts, logged outputs, and a short takeaway.",
        xp: 90,
        skill: "Secure engineering",
        unlock: { type: "prop", id: "laptop", label: "Laptop accessory" },
      },
      {
        title: "Read three papers properly",
        description:
          "Choose three papers on prompt injection or adversarial ML. For each, write one paragraph on the method and one open question.",
        why: "Reading with a pen changes what you notice. This is how researchers build taste.",
        difficulty: "gentle",
        effort: "3 × 40 min",
        criteria: "Three summaries, each with a method note and an open question.",
        xp: 60,
        skill: "Research & writing",
        unlock: { type: "prop", id: "notebook", label: "Field notebook" },
      },
      {
        title: "Write a threat model for an AI app",
        description:
          "Choose an AI product you use. Diagram its assets, entry points, and the three failures that would matter most.",
        why: "Threat modeling is the habit that separates security researchers from security enthusiasts.",
        difficulty: "focused",
        effort: "90 min",
        criteria: "A one-page model with assets, entry points, and three prioritized risks.",
        xp: 100,
        skill: "LLM security",
        unlock: { type: "accessory", id: "badge", label: "Researcher badge" },
      },
      {
        title: "Publish a research notebook",
        description:
          "Turn your test rig and notes into a public write-up: question, method, results, what surprised you.",
        why: "A public artifact proves the skill and invites the feedback that makes you better.",
        difficulty: "stretch",
        effort: "1–2 weeks",
        criteria: "A public repo or post with a clear method, results, and limitations.",
        xp: 150,
        skill: "Research & writing",
        unlock: { type: "doodle", id: "papers", label: "Floating papers" },
      },
      {
        title: "Teach it back",
        description:
          "Explain prompt injection to a friend in ten minutes, then write down the question they asked that you could not answer.",
        why: "Teaching exposes the gap between recognizing a term and actually understanding it.",
        difficulty: "focused",
        effort: "60 min",
        criteria: "A short teach-back outline plus one honest gap you noticed.",
        xp: 80,
        skill: "Research & writing",
        unlock: { type: "accessory", id: "round-glasses", label: "Round glasses" },
      },
    ],
  },
  {
    id: "ai-research-scientist",
    title: "AI Research Scientist",
    short: "AI Research",
    tagline: "Ask better questions of intelligent systems.",
    icon: "flask",
    blurb:
      "Run careful experiments, write clearly, and push the frontier one reproducible result at a time.",
    futureTitle: "The AI Research Scientist",
    skills: [
      {
        skill: "LLM fundamentals",
        target: 4,
        targetLabel: "Advanced practitioner",
        note: "From tokenization to training dynamics, the pieces connect.",
        nextStep: "Explain transformers end-to-end without notes.",
        keywords: ["ai", "llm", "machine learning", "model"],
      },
      {
        skill: "Research methods",
        target: 3,
        targetLabel: "Independent research capability",
        note: "You can turn a hunch into a falsifiable experiment.",
        nextStep: "Write a one-page protocol for your next idea.",
        keywords: ["research", "paper", "thesis"],
      },
      {
        skill: "ML engineering",
        target: 3,
        targetLabel: "Comfortable building",
        note: "Training runs, data pipelines, and evals stop being scary.",
        nextStep: "Reproduce one small training result.",
        keywords: ["python", "programming", "engineering", "data"],
      },
      {
        skill: "Scientific writing",
        target: 3,
        targetLabel: "Clear and publishable",
        note: "Your writing makes the method easy to trust and repeat.",
        nextStep: "Rewrite one abstract in three different lengths.",
        keywords: ["writing", "paper", "research"],
      },
      {
        skill: "Experiment design",
        target: 3,
        targetLabel: "Reliable results",
        note: "You control variables and report uncertainty honestly.",
        nextStep: "Add a baseline and an ablation to your next notebook.",
        keywords: ["experiment", "research", "data"],
      },
    ],
    missions: [
      {
        title: "Start a paper club of one",
        description:
          "Pick one recent AI paper and write a half-page summary: claim, method, evidence, doubt.",
        why: "A weekly reading habit compounds faster than any course.",
        difficulty: "gentle",
        effort: "40 min",
        criteria: "Half a page covering claim, method, evidence, and your doubt.",
        xp: 40,
        skill: "LLM fundamentals",
        unlock: { type: "prop", id: "notebook", label: "Field notebook" },
      },
      {
        title: "Reproduce a small result",
        description:
          "Choose a tiny published experiment and reproduce it on a small scale. Record every place you got stuck.",
        why: "Reproduction is the fastest way to learn what papers quietly assume.",
        difficulty: "stretch",
        effort: "1 week",
        criteria: "A notebook that reproduces the trend and logs the friction points.",
        xp: 140,
        skill: "ML engineering",
        unlock: { type: "prop", id: "laptop", label: "Laptop accessory" },
      },
      {
        title: "Draw your literature map",
        description:
          "Map ten papers in your area by method and result. Mark the empty space you find most interesting.",
        why: "Research is a conversation; a map shows you where a sentence is missing.",
        difficulty: "focused",
        effort: "90 min",
        criteria: "Ten papers mapped, with one circled gap you could explore.",
        xp: 80,
        skill: "Research methods",
        unlock: { type: "doodle", id: "formula", label: "Floating formulas" },
      },
      {
        title: "Write an explainer for a smart friend",
        description:
          "Explain one AI concept in 600 words with a diagram, no jargon shortcuts.",
        why: "Clear writing is a research instrument, not an afterthought.",
        difficulty: "focused",
        effort: "90 min",
        criteria: "A 600-word explainer plus one diagram a beginner could follow.",
        xp: 80,
        skill: "Scientific writing",
        unlock: { type: "accessory", id: "round-glasses", label: "Round glasses" },
      },
      {
        title: "Open-source a tiny research tool",
        description:
          "Package one helper from your experiments — a dataloader, eval script, or plotting tool — and document it.",
        why: "Tools travel further than opinions and make collaboration easy.",
        difficulty: "stretch",
        effort: "1 week",
        criteria: "A public repo with a README another person could run.",
        xp: 150,
        skill: "ML engineering",
        unlock: { type: "doodle", id: "papers", label: "Floating papers" },
      },
      {
        title: "Design a falsifiable question",
        description:
          "Write one research question, the result that would prove it wrong, and the smallest experiment that could test it.",
        why: "The quality of your career tracks the quality of your questions.",
        difficulty: "focused",
        effort: "60 min",
        criteria: "One question, one disproof condition, one minimal experiment.",
        xp: 90,
        skill: "Experiment design",
        unlock: { type: "accessory", id: "badge", label: "Lab badge" },
      },
    ],
  },
  {
    id: "cybersecurity-expert",
    title: "Cybersecurity Expert",
    short: "Cybersecurity",
    tagline: "Find the weakness before someone else does.",
    icon: "shield",
    blurb:
      "Think like an attacker, build like a defender, and make security a habit instead of a scare.",
    futureTitle: "The Security Engineer",
    skills: [
      {
        skill: "Threat modeling",
        target: 4,
        targetLabel: "Advanced practitioner",
        note: "You see systems as entry points, assets, and trust boundaries.",
        nextStep: "Threat-model one app you use weekly.",
        keywords: ["security", "cyber", "threat"],
      },
      {
        skill: "Application security",
        target: 3,
        targetLabel: "Applied expertise",
        note: "You can find and fix the bugs that matter most.",
        nextStep: "Audit one small web app for its top three risks.",
        keywords: ["web", "security", "programming", "code"],
      },
      {
        skill: "Cryptography basics",
        target: 2,
        targetLabel: "Confident user",
        note: "You know what to use, what not to invent, and why.",
        nextStep: "Write a plain-language guide to hashing vs encryption.",
        keywords: ["crypto", "security", "math"],
      },
      {
        skill: "Incident response",
        target: 3,
        targetLabel: "Calm under pressure",
        note: "You can triage, contain, and explain without panic.",
        nextStep: "Run a tabletop drill for one realistic incident.",
        keywords: ["security", "ops", "operations"],
      },
      {
        skill: "Security communication",
        target: 3,
        targetLabel: "Trusted explainer",
        note: "You make risk legible to people who do not speak security.",
        nextStep: "Turn one finding into a one-page executive note.",
        keywords: ["writing", "communication", "business"],
      },
    ],
    missions: [
      {
        title: "Complete one hands-on CTF room",
        description:
          "Finish a beginner security challenge end-to-end and write down the exact command or insight that unlocked it.",
        why: "Muscle memory comes from touching the thing, not watching someone else.",
        difficulty: "focused",
        effort: "90 min",
        criteria: "A solved challenge plus a short notes entry on the key insight.",
        xp: 70,
        skill: "Application security",
        unlock: { type: "doodle", id: "shield", label: "Shield doodle" },
      },
      {
        title: "Threat-model a real app",
        description:
          "Choose one app you use. List assets, entry points, trust boundaries, and the three risks you would fix first.",
        why: "Threat modeling is the core thinking skill behind defensive work.",
        difficulty: "focused",
        effort: "90 min",
        criteria: "A one-page diagram with three prioritized risks and fixes.",
        xp: 90,
        skill: "Threat modeling",
        unlock: { type: "accessory", id: "badge", label: "Security badge" },
      },
      {
        title: "Build a small home lab",
        description:
          "Stand up a deliberately vulnerable local app or VM and document your setup steps so you can rebuild it.",
        why: "A lab you can break safely is where real learning happens.",
        difficulty: "focused",
        effort: "2 hours",
        criteria: "A repeatable setup log and one screenshot of your lab running.",
        xp: 90,
        skill: "Application security",
        unlock: { type: "prop", id: "laptop", label: "Laptop accessory" },
      },
      {
        title: "Explain cryptography without the fog",
        description:
          "Write a plain-language comparison of hashing, symmetric, and asymmetric encryption with one wrong-use example each.",
        why: "Misunderstanding crypto is a classic source of real breaches.",
        difficulty: "gentle",
        effort: "60 min",
        criteria: "A one-page comparison with one misuse example per concept.",
        xp: 60,
        skill: "Cryptography basics",
        unlock: { type: "prop", id: "notebook", label: "Field notebook" },
      },
      {
        title: "Write an incident post-mortem",
        description:
          "Take a public incident report, reconstruct the timeline, and write the executive summary you would have sent.",
        why: "Security work is storytelling under pressure.",
        difficulty: "focused",
        effort: "75 min",
        criteria: "A timeline, root cause, and a 200-word executive summary.",
        xp: 80,
        skill: "Incident response",
        unlock: { type: "doodle", id: "papers", label: "Floating papers" },
      },
      {
        title: "Make a 6-week study plan",
        description:
          "Pick one certification or skill track and translate it into six weekly deliverables you will actually finish.",
        why: "A plan beats a wish. Small weekly outcomes keep momentum honest.",
        difficulty: "gentle",
        effort: "40 min",
        criteria: "Six dated weekly deliverables with a check-in day.",
        xp: 50,
        skill: "Security communication",
        unlock: { type: "accessory", id: "lanyard", label: "Conference lanyard" },
      },
    ],
  },
  {
    id: "technology-entrepreneur",
    title: "Technology Entrepreneur",
    short: "Entrepreneurship",
    tagline: "Build something people actually want.",
    icon: "rocket",
    blurb:
      "Talk to users, ship the smallest real thing, and learn faster than the market moves.",
    futureTitle: "The Builder",
    skills: [
      {
        skill: "Customer discovery",
        target: 4,
        targetLabel: "Ruthlessly curious",
        note: "You ask about problems, not compliments.",
        nextStep: "Interview three people about the problem, not the idea.",
        keywords: ["business", "startup", "product", "customer"],
      },
      {
        skill: "Rapid prototyping",
        target: 3,
        targetLabel: "Ship weekly",
        note: "A rough demo in days beats a perfect plan in months.",
        nextStep: "Build a clickable prototype of your core loop.",
        keywords: ["programming", "design", "prototype", "code"],
      },
      {
        skill: "Go-to-market",
        target: 3,
        targetLabel: "Practical operator",
        note: "You know who the first ten users are and where they gather.",
        nextStep: "Write your first-user list and one outreach message.",
        keywords: ["marketing", "business", "sales", "growth"],
      },
      {
        skill: "Financial basics",
        target: 2,
        targetLabel: "Confident with numbers",
        note: "You can sketch a unit economics model without fear.",
        nextStep: "Model your pricing on one page.",
        keywords: ["business", "finance", "economics"],
      },
      {
        skill: "Storytelling",
        target: 3,
        targetLabel: "Clear and compelling",
        note: "You can explain the product in one sentence people repeat.",
        nextStep: "Pitch your idea in 60 seconds, then in one line.",
        keywords: ["writing", "communication", "design", "art"],
      },
    ],
    missions: [
      {
        title: "Talk to three real users",
        description:
          "Interview three people about the problem you care about. Ask what they do today, not what they would buy.",
        why: "Every good product starts with someone else's difficult Tuesday.",
        difficulty: "focused",
        effort: "3 × 30 min",
        criteria: "Three interview notes with one repeated pain you can quote.",
        xp: 90,
        skill: "Customer discovery",
        unlock: { type: "prop", id: "notebook", label: "Field notebook" },
      },
      {
        title: "Build the one-screen prototype",
        description:
          "Make the smallest clickable version of your core loop. One screen, one action, one outcome.",
        why: "A prototype creates a conversation that a pitch deck cannot.",
        difficulty: "focused",
        effort: "3 hours",
        criteria: "A clickable prototype someone else can try without your narration.",
        xp: 100,
        skill: "Rapid prototyping",
        unlock: { type: "prop", id: "laptop", label: "Laptop accessory" },
      },
      {
        title: "Write your first-user list",
        description:
          "Name ten specific people or communities who would use this first, and one honest reason each might say no.",
        why: "Specific beats big. Your first ten users decide your first twenty.",
        difficulty: "gentle",
        effort: "40 min",
        criteria: "Ten named people or communities, plus one likely objection each.",
        xp: 50,
        skill: "Go-to-market",
        unlock: { type: "doodle", id: "rocket", label: "Rocket doodle" },
      },
      {
        title: "Sketch the money on one page",
        description:
          "Model price, cost, and the number of customers needed to reach one meaningful goal. Show your assumptions.",
        why: "Simple numbers turn a dream into a decision.",
        difficulty: "focused",
        effort: "60 min",
        criteria: "One page: price, unit cost, assumptions, and a break-even line.",
        xp: 70,
        skill: "Financial basics",
        unlock: { type: "doodle", id: "chart", label: "Growth chart" },
      },
      {
        title: "Pitch it in sixty seconds",
        description:
          "Record a one-minute pitch: who it is for, the pain, your solution, and what you are asking for.",
        why: "A story you can say out loud is easier to improve than one on a slide.",
        difficulty: "gentle",
        effort: "45 min",
        criteria: "A recorded or written 60-second pitch with all four parts.",
        xp: 60,
        skill: "Storytelling",
        unlock: { type: "accessory", id: "headphones", label: "Headphones" },
      },
      {
        title: "Launch one honest MVP",
        description:
          "Put a real version in front of at least five people and collect what they did, not just what they said.",
        why: "Shipping is the only feedback loop that counts.",
        difficulty: "stretch",
        effort: "1–2 weeks",
        criteria: "A live link, five real users, and three observed friction points.",
        xp: 150,
        skill: "Rapid prototyping",
        unlock: { type: "doodle", id: "sparkles", label: "Achievement sparkle" },
      },
    ],
  },
  {
    id: "software-architect",
    title: "Software Architect",
    short: "Architecture",
    tagline: "Design systems that stay calm at scale.",
    icon: "blueprint",
    blurb:
      "Make the big structural calls: boundaries, trade-offs, and the small decisions that age well.",
    futureTitle: "The Software Architect",
    skills: [
      {
        skill: "System design",
        target: 4,
        targetLabel: "Trusted architect",
        note: "You reason about scale, failure, and cost before code.",
        nextStep: "Write a one-page design doc for a system you use.",
        keywords: ["architecture", "system", "design", "engineering"],
      },
      {
        skill: "APIs & data modeling",
        target: 3,
        targetLabel: "Applied expertise",
        note: "Contracts and schemas are your design tools.",
        nextStep: "Redesign one API contract for clarity and change safety.",
        keywords: ["api", "database", "programming", "backend"],
      },
      {
        skill: "Reliability",
        target: 3,
        targetLabel: "Operationally fluent",
        note: "You design for the bad day, not just the demo.",
        nextStep: "Add timeouts, retries, and an error budget to one service.",
        keywords: ["reliability", "ops", "devops", "backend"],
      },
      {
        skill: "Code review",
        target: 3,
        targetLabel: "Mentor-level feedback",
        note: "Your reviews improve the design, not just the syntax.",
        nextStep: "Review one PR focusing on boundaries and naming.",
        keywords: ["code", "engineering", "programming", "review"],
      },
      {
        skill: "Technical writing",
        target: 3,
        targetLabel: "Decision-ready documents",
        note: "Your docs help a team choose, not just understand.",
        nextStep: "Write one ADR with options and a recommendation.",
        keywords: ["writing", "documentation", "research"],
      },
    ],
    missions: [
      {
        title: "Write a real design doc",
        description:
          "Pick a system you use and write context, constraints, two options, and a recommendation.",
        why: "Architecture is mostly the discipline of making trade-offs explicit.",
        difficulty: "focused",
        effort: "90 min",
        criteria: "A one-page doc with two options and a clear recommendation.",
        xp: 90,
        skill: "System design",
        unlock: { type: "prop", id: "notebook", label: "Design notebook" },
      },
      {
        title: "Refactor one messy module",
        description:
          "Choose a module you know and improve its seams: names, boundaries, and tests — without changing behavior.",
        why: "Good architecture is learned by improving something real.",
        difficulty: "focused",
        effort: "2 hours",
        criteria: "A behavior-preserving refactor plus a short note on the new seams.",
        xp: 100,
        skill: "APIs & data modeling",
        unlock: { type: "prop", id: "laptop", label: "Laptop accessory" },
      },
      {
        title: "Read one reliability chapter",
        description:
          "Read a chapter on failure or SLOs, then apply one idea to a service you touch.",
        why: "Reliability thinking is a habit built from small transfers.",
        difficulty: "gentle",
        effort: "60 min",
        criteria: "Three takeaways and one concrete change you made.",
        xp: 50,
        skill: "Reliability",
        unlock: { type: "doodle", id: "chart", label: "SLO chart" },
      },
      {
        title: "Design one API contract",
        description:
          "Write an API schema for a small feature, including error cases, pagination, and versioning.",
        why: "APIs are promises; clear promises reduce future pain.",
        difficulty: "focused",
        effort: "75 min",
        criteria: "A schema with happy path, errors, pagination, and a versioning note.",
        xp: 80,
        skill: "APIs & data modeling",
        unlock: { type: "doodle", id: "code", label: "Floating code" },
      },
      {
        title: "Run a failure drill",
        description:
          "Break something on purpose in a safe environment. Watch what pages, what recovers, and what confuses you.",
        why: "Failure is a teacher only when you schedule the lesson.",
        difficulty: "focused",
        effort: "90 min",
        criteria: "A short incident note: what broke, what you expected, what actually happened.",
        xp: 90,
        skill: "Reliability",
        unlock: { type: "doodle", id: "bolt", label: "Lightning doodle" },
      },
      {
        title: "Lead an architecture review",
        description:
          "Present your design doc to one person and write down the three questions you could not answer.",
        why: "Reviews turn private reasoning into shared decisions.",
        difficulty: "stretch",
        effort: "1 week",
        criteria: "A review session and a revised doc with the unanswered questions closed.",
        xp: 140,
        skill: "Technical writing",
        unlock: { type: "accessory", id: "square-glasses", label: "Square glasses" },
      },
    ],
  },
  {
    id: "creative-technologist",
    title: "Creative Technologist",
    short: "Creative Tech",
    tagline: "Make technology feel like art.",
    icon: "palette",
    blurb:
      "Blend code, design, and play into interactive work that people feel before they understand.",
    futureTitle: "The Creative Technologist",
    skills: [
      {
        skill: "Creative coding",
        target: 4,
        targetLabel: "Expressive and fluent",
        note: "Code becomes a material, not just a tool.",
        nextStep: "Make one generative sketch a week for three weeks.",
        keywords: ["programming", "art", "design", "creative"],
      },
      {
        skill: "Interaction design",
        target: 3,
        targetLabel: "Delightfully clear",
        note: "You design the moment, not only the screen.",
        nextStep: "Prototype one interaction with sound or motion.",
        keywords: ["design", "ux", "interaction", "art"],
      },
      {
        skill: "AI prototyping",
        target: 3,
        targetLabel: "Fast and curious",
        note: "You can test an AI idea in an afternoon.",
        nextStep: "Build a tiny AI-powered toy this weekend.",
        keywords: ["ai", "llm", "prototype", "technology"],
      },
      {
        skill: "Visual craft",
        target: 3,
        targetLabel: "Distinctive taste",
        note: "Your work has a recognizable feel.",
        nextStep: "Create a small moodboard and one type study.",
        keywords: ["art", "design", "visual", "typography"],
      },
      {
        skill: "Portfolio storytelling",
        target: 3,
        targetLabel: "Memorable case studies",
        note: "You can show the thinking, not just the output.",
        nextStep: "Write one case study with process and a lesson.",
        keywords: ["writing", "portfolio", "design", "story"],
      },
    ],
    missions: [
      {
        title: "Make a generative sketch",
        description:
          "Write a small program that produces a unique image or animation each time it runs.",
        why: "Creative coding gets easier the moment output becomes a habit.",
        difficulty: "focused",
        effort: "2 hours",
        criteria: "A runnable sketch with one parameter that visibly changes the output.",
        xp: 80,
        skill: "Creative coding",
        unlock: { type: "doodle", id: "palette", label: "Palette doodle" },
      },
      {
        title: "Build an interactive toy",
        description:
          "Make a tiny browser toy with one clear interaction and one moment of surprise.",
        why: "Taste comes from shipping small, delightful loops.",
        difficulty: "focused",
        effort: "3 hours",
        criteria: "A live page with one obvious action and a delightful response.",
        xp: 100,
        skill: "Interaction design",
        unlock: { type: "prop", id: "laptop", label: "Laptop accessory" },
      },
      {
        title: "Take apart a tool you love",
        description:
          "Pick an AI or design tool you admire. Write down the three choices that make it feel good.",
        why: "Reverse-engineering taste is faster than waiting for inspiration.",
        difficulty: "gentle",
        effort: "45 min",
        criteria: "Three specific design or product choices with examples.",
        xp: 50,
        skill: "Visual craft",
        unlock: { type: "prop", id: "notebook", label: "Sketchbook" },
      },
      {
        title: "Make an AI-powered mini toy",
        description:
          "Build the smallest possible AI feature — a caption, a remix, a character — and cap it at one afternoon.",
        why: "AI is a new creative material; play is the research method.",
        difficulty: "focused",
        effort: "3 hours",
        criteria: "A working mini experience with a clear input and a surprising output.",
        xp: 100,
        skill: "AI prototyping",
        unlock: { type: "doodle", id: "sparkles", label: "Idea sparkles" },
      },
      {
        title: "Show one piece in public",
        description:
          "Publish one small piece with a title, one paragraph of context, and a link people can share.",
        why: "Public work attracts collaborators and honest feedback.",
        difficulty: "stretch",
        effort: "1 week",
        criteria: "A public link with a title and a short process note.",
        xp: 120,
        skill: "Portfolio storytelling",
        unlock: { type: "doodle", id: "papers", label: "Floating papers" },
      },
      {
        title: "Write your process essay",
        description:
          "Write 400 words on how you made your last piece: the dead ends, the turn, the final choice.",
        why: "Process stories are what turn a portfolio into a point of view.",
        difficulty: "gentle",
        effort: "60 min",
        criteria: "A 400-word essay that names one dead end and one decision.",
        xp: 60,
        skill: "Portfolio storytelling",
        unlock: { type: "accessory", id: "earrings", label: "Star earrings" },
      },
    ],
  },
  {
    id: "ai-product-leader",
    title: "AI Product Leader",
    short: "AI Product",
    tagline: "Turn models into products people trust.",
    icon: "megaphone",
    blurb:
      "Find the real user problem, define what good looks like, and guide a team through the ambiguity.",
    futureTitle: "The AI Product Leader",
    skills: [
      {
        skill: "User research",
        target: 4,
        targetLabel: "Deeply user-led",
        note: "You can separate a request from the underlying job.",
        nextStep: "Run five interviews on one workflow.",
        keywords: ["research", "product", "business", "ux"],
      },
      {
        skill: "Roadmapping",
        target: 3,
        targetLabel: "Clear prioritisation",
        note: "Your plans show bets and trade-offs, not wishlists.",
        nextStep: "Turn one vague goal into three sequenced bets.",
        keywords: ["product", "planning", "business", "strategy"],
      },
      {
        skill: "Metrics",
        target: 3,
        targetLabel: "Outcome fluent",
        note: "You know which number would change your mind.",
        nextStep: "Draw a one-screen metrics tree.",
        keywords: ["data", "analytics", "business", "metrics"],
      },
      {
        skill: "AI evaluation",
        target: 3,
        targetLabel: "Rigorous and practical",
        note: "You design evals that reflect real user quality.",
        nextStep: "Write a 15-prompt eval rubric for one AI feature.",
        keywords: ["ai", "llm", "evaluation", "research"],
      },
      {
        skill: "Cross-team storytelling",
        target: 3,
        targetLabel: "Aligns a room",
        note: "You make ambiguity feel navigable.",
        nextStep: "Write a half-page decision memo for a tricky call.",
        keywords: ["communication", "writing", "leadership", "business"],
      },
    ],
    missions: [
      {
        title: "Run five user interviews",
        description:
          "Interview five people about one workflow they dislike. Ask for stories, not opinions.",
        why: "Good AI products start with a job, not a model.",
        difficulty: "focused",
        effort: "3 hours",
        criteria: "Five notes and one repeated friction you can quote.",
        xp: 90,
        skill: "User research",
        unlock: { type: "prop", id: "notebook", label: "Interview notebook" },
      },
      {
        title: "Write a one-page PRD",
        description:
          "Describe one problem, three user stories, the non-goals, and how you will know it worked.",
        why: "A tight PRD creates alignment faster than a long specification.",
        difficulty: "focused",
        effort: "75 min",
        criteria: "One page with problem, stories, non-goals, and success signal.",
        xp: 80,
        skill: "Roadmapping",
        unlock: { type: "prop", id: "laptop", label: "Laptop accessory" },
      },
      {
        title: "Design a 15-prompt eval",
        description:
          "Write fifteen test prompts for one AI feature and define what a good answer must include.",
        why: "Evaluation is the product discipline that keeps AI honest.",
        difficulty: "focused",
        effort: "90 min",
        criteria: "Fifteen prompts, a scoring rubric, and one known failure case.",
        xp: 100,
        skill: "AI evaluation",
        unlock: { type: "accessory", id: "round-glasses", label: "Round glasses" },
      },
      {
        title: "Draw your metrics tree",
        description:
          "Connect one north-star metric to three inputs and one guardrail. Label the assumptions.",
        why: "Metrics are a model of how value is created.",
        difficulty: "gentle",
        effort: "45 min",
        criteria: "A one-screen tree with one north star, three inputs, one guardrail.",
        xp: 50,
        skill: "Metrics",
        unlock: { type: "doodle", id: "chart", label: "Metrics chart" },
      },
      {
        title: "Pitch the decision memo",
        description:
          "Write a half-page memo recommending one option for a genuinely ambiguous product call.",
        why: "Leaders are paid for clear reasoning under uncertainty.",
        difficulty: "focused",
        effort: "60 min",
        criteria: "A half-page memo with options, a recommendation, and a reversal signal.",
        xp: 75,
        skill: "Cross-team storytelling",
        unlock: { type: "doodle", id: "papers", label: "Floating papers" },
      },
      {
        title: "Run a launch retro",
        description:
          "After shipping one small feature, write what happened, what surprised you, and what you would change.",
        why: "Product judgment compounds through honest reflection.",
        difficulty: "gentle",
        effort: "40 min",
        criteria: "A retro note with expected vs. actual and one changed habit.",
        xp: 55,
        skill: "Roadmapping",
        unlock: { type: "accessory", id: "lanyard", label: "Team lanyard" },
      },
    ],
  },
  {
    id: "independent-researcher",
    title: "Independent Researcher",
    short: "Independent Research",
    tagline: "Follow the question without waiting for permission.",
    icon: "quill",
    blurb:
      "Carve out a niche, build a body of work, and publish findings from wherever you are.",
    futureTitle: "The Independent Researcher",
    skills: [
      {
        skill: "Question framing",
        target: 4,
        targetLabel: "Sharp and original",
        note: "Your questions are small enough to answer and big enough to matter.",
        nextStep: "Write three versions of one question, each narrower.",
        keywords: ["research", "writing", "curious"],
      },
      {
        skill: "Deep reading",
        target: 3,
        targetLabel: "Synthesis-level",
        note: "You can hold ten papers in one mental model.",
        nextStep: "Create a reading sprint with three sources.",
        keywords: ["research", "reading", "paper"],
      },
      {
        skill: "Writing & publishing",
        target: 3,
        targetLabel: "Publicly readable",
        note: "Your work is clear enough for a stranger to use.",
        nextStep: "Draft a 700-word note with one figure.",
        keywords: ["writing", "paper", "publishing"],
      },
      {
        skill: "Funding basics",
        target: 2,
        targetLabel: "Practical awareness",
        note: "You know how independent work gets supported.",
        nextStep: "Sketch a mini budget for your next experiment.",
        keywords: ["business", "funding", "grants"],
      },
      {
        skill: "Community",
        target: 3,
        targetLabel: "Generous and visible",
        note: "You trade ideas in public and make others smarter.",
        nextStep: "Share one finding in a community you respect.",
        keywords: ["community", "communication", "writing"],
      },
    ],
    missions: [
      {
        title: "Find your one sharp question",
        description:
          "Write your broad curiosity, then narrow it three times until it becomes one answerable question.",
        why: "Independent research lives or dies on question quality.",
        difficulty: "gentle",
        effort: "40 min",
        criteria: "One final question plus the three narrowed versions.",
        xp: 50,
        skill: "Question framing",
        unlock: { type: "prop", id: "notebook", label: "Research notebook" },
      },
      {
        title: "Run a seven-day reading sprint",
        description:
          "Read three sources on your question. For each, capture the claim, evidence, and your disagreement.",
        why: "Synthesis is a sport you can train.",
        difficulty: "focused",
        effort: "5 × 40 min",
        criteria: "Three source cards with claim, evidence, and one disagreement each.",
        xp: 80,
        skill: "Deep reading",
        unlock: { type: "doodle", id: "books", label: "Floating books" },
      },
      {
        title: "Build a tiny pilot",
        description:
          "Design the smallest possible study, prototype, or dataset that could shed light on your question.",
        why: "A pilot makes a question feel real and visible.",
        difficulty: "focused",
        effort: "3 hours",
        criteria: "A pilot artifact with a note on what you learned and what changed.",
        xp: 100,
        skill: "Question framing",
        unlock: { type: "prop", id: "laptop", label: "Laptop accessory" },
      },
      {
        title: "Draft a public research note",
        description:
          "Write a 700-word note: question, what you tried, what you found, what you still do not know.",
        why: "Publishing is how independent work becomes part of a conversation.",
        difficulty: "stretch",
        effort: "1 week",
        criteria: "A 700-word note with one figure and an honest limitations section.",
        xp: 130,
        skill: "Writing & publishing",
        unlock: { type: "doodle", id: "papers", label: "Floating papers" },
      },
      {
        title: "Sketch a mini budget",
        description:
          "List what your next experiment needs — time, tools, data — and what each costs in rough terms.",
        why: "Clarity about resources protects the work.",
        difficulty: "gentle",
        effort: "30 min",
        criteria: "A one-page budget with three line items and one trade-off.",
        xp: 40,
        skill: "Funding basics",
        unlock: { type: "doodle", id: "chart", label: "Budget chart" },
      },
      {
        title: "Share it with the community",
        description:
          "Post one finding in a community you respect and ask the one question you still cannot answer.",
        why: "Independent does not mean alone.",
        difficulty: "focused",
        effort: "45 min",
        criteria: "A public post with a finding and one genuine open question.",
        xp: 60,
        skill: "Community",
        unlock: { type: "accessory", id: "beanie", label: "Thinking beanie" },
      },
    ],
  },
  {
    id: "custom",
    title: "Your own path",
    short: "Custom path",
    tagline: "Define your own version of success.",
    icon: "compass",
    blurb:
      "Write your own aspiration and let the journal build a personal path around it.",
    futureTitle: "The Original",
    skills: [
      {
        skill: "Focused practice",
        target: 3,
        targetLabel: "Consistent and visible",
        note: "You show up on the days that are not exciting.",
        nextStep: "Schedule three 45-minute practice blocks this week.",
        keywords: ["practice", "focus", "discipline"],
      },
      {
        skill: "Craft",
        target: 3,
        targetLabel: "Recognisably good",
        note: "Your work has standards you can explain.",
        nextStep: "Study one piece of work you admire and copy it.",
        keywords: ["craft", "design", "art", "writing"],
      },
      {
        skill: "Feedback loops",
        target: 3,
        targetLabel: "Comfortably iterative",
        note: "You seek the feedback that stings usefully.",
        nextStep: "Show one work-in-progress to two people.",
        keywords: ["feedback", "learning", "community"],
      },
      {
        skill: "Shipping",
        target: 3,
        targetLabel: "Small and real",
        note: "You finish small things instead of polishing forever.",
        nextStep: "Define one shippable slice for Friday.",
        keywords: ["shipping", "projects", "building"],
      },
      {
        skill: "Reflection",
        target: 3,
        targetLabel: "Honest self-review",
        note: "You review your week without flattery or drama.",
        nextStep: "Write a five-line Friday review.",
        keywords: ["reflection", "journal", "writing"],
      },
    ],
    missions: [
      {
        title: "Name your one-sentence goal",
        description:
          "Write one sentence describing who you want to be in this area, then underline the word that scares you.",
        why: "A direction is easier to hold than a plan.",
        difficulty: "gentle",
        effort: "20 min",
        criteria: "One sentence and one word you marked as the real work.",
        xp: 40,
        skill: "Reflection",
        unlock: { type: "prop", id: "notebook", label: "Journal notebook" },
      },
      {
        title: "Design your practice block",
        description:
          "Plan three 45-minute practice blocks this week with a specific artefact for each one.",
        why: "Practice becomes real when it has a time and an output.",
        difficulty: "gentle",
        effort: "25 min",
        criteria: "Three dated blocks, each with a tiny deliverable.",
        xp: 45,
        skill: "Focused practice",
        unlock: { type: "prop", id: "coffee", label: "Focus coffee" },
      },
      {
        title: "Copy something great",
        description:
          "Pick a piece of work you admire and recreate it closely. Note every choice you did not expect.",
        why: "Copying makes taste visible and transferable.",
        difficulty: "focused",
        effort: "2 hours",
        criteria: "Your copy plus three notes on choices that surprised you.",
        xp: 70,
        skill: "Craft",
        unlock: { type: "doodle", id: "compass", label: "Compass doodle" },
      },
      {
        title: "Ask for one hard review",
        description:
          "Share a work-in-progress with someone honest and ask for the thing you most fear hearing.",
        why: "Feedback loops are the fastest route from decent to good.",
        difficulty: "focused",
        effort: "45 min",
        criteria: "One review asked for and one specific change made from it.",
        xp: 70,
        skill: "Feedback loops",
        unlock: { type: "accessory", id: "headphones", label: "Headphones" },
      },
      {
        title: "Ship a Friday slice",
        description:
          "Choose one small, complete piece of the work and finish it this week. Nothing extra.",
        why: "Finishing is a skill, and it is trained by finishing.",
        difficulty: "focused",
        effort: "1 week",
        criteria: "One finished artefact you can show someone on Friday.",
        xp: 100,
        skill: "Shipping",
        unlock: { type: "doodle", id: "sparkles", label: "Achievement sparkle" },
      },
      {
        title: "Write the five-line review",
        description:
          "At the end of the week, write: what I did, what I avoided, what I learned, what I'll drop, what's next.",
        why: "Small honest reviews prevent big quiet stuckness.",
        difficulty: "gentle",
        effort: "15 min",
        criteria: "Five lines written on a Friday, no editing allowed.",
        xp: 35,
        skill: "Reflection",
        unlock: { type: "accessory", id: "round-glasses", label: "Round glasses" },
      },
    ],
  },
];

export function aspirationById(id: string): Aspiration {
  return ASPIRATIONS.find((entry) => entry.id === id) ?? ASPIRATIONS[ASPIRATIONS.length - 1];
}

export const DASHBOARD_FEATURES = [
  {
    key: "talk",
    title: "Talk to Future Me",
    blurb: "Ask your imagined future self for advice, prioritisation, and a nudge.",
    href: "/dashboard/chat",
  },
  {
    key: "transformation",
    title: "My Transformation",
    blurb: "See present skills beside the targets your future self is aiming at.",
    href: "/dashboard/transformation",
  },
  {
    key: "missions",
    title: "My Missions",
    blurb: "Small, real, completable steps that grow XP and evolve your doodle.",
    href: "/dashboard/missions",
  },
  {
    key: "skills",
    title: "My Skill Journey",
    blurb: "Trace the skill gaps that matter and the next move for each one.",
    href: "/dashboard/transformation#skills",
  },
] as const;
