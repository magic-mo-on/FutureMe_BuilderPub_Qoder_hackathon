const NO_STORE = { "Cache-Control": "no-store" };

const MAX_BODY_BYTES = 24 * 1024;
const MAX_MESSAGE_CHARS = 2000;

interface ChatRequestBody {
  message?: unknown;
  history?: unknown;
  profile?: unknown;
}

interface SafeProfile {
  name: string;
  aspirationTitle: string;
  personality: string[];
  interests: string[];
  skills: string[];
  gaps: { skill: string; present: string; target: string }[];
  vision: string;
}

function asString(value: unknown, limit: number): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function asStringList(value: unknown, limit: number, each = 80): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((entry): entry is string => typeof entry === "string")
    .map((entry) => entry.trim().slice(0, each))
    .filter(Boolean)
    .slice(0, limit);
}

function parseProfile(value: unknown): SafeProfile {
  const raw = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const gaps = Array.isArray(raw.gaps)
    ? raw.gaps
        .filter((entry): entry is Record<string, unknown> => !!entry && typeof entry === "object")
        .map((entry) => ({
          skill: asString(entry.skill, 60),
          present: asString(entry.present, 40),
          target: asString(entry.target, 40),
        }))
        .filter((entry) => entry.skill)
        .slice(0, 6)
    : [];
  return {
    name: asString(raw.name, 60),
    aspirationTitle: asString(raw.aspirationTitle, 100),
    personality: asStringList(raw.personality, 8),
    interests: asStringList(raw.interests, 8),
    skills: asStringList(raw.skills, 12),
    gaps,
    vision: asString(raw.vision, 400),
  };
}

function systemPrompt(profile: SafeProfile): string {
  const gapText = profile.gaps.length
    ? profile.gaps
        .map((gap) => `${gap.skill} (now: ${gap.present || "starting"}; aiming for: ${gap.target || "confident"})`)
        .join("; ")
    : "no specific gaps recorded";
  return [
    "You are Future Me, a fictional, imagined future version of the user in a playful doodle journal.",
    "Speak warmly and directly in first person as that future self, but never pretend to remember real events, never claim to know the future, and never assert facts about the user that are not in the profile context.",
    "Be concrete, kind, and occasionally challenging. Prefer one clear next step over many. Keep replies to about 120-180 words unless the user asks for a plan.",
    "Do not diagnose, do not give medical, legal, or financial advice, and do not claim to verify skills or achievements.",
    "If the user expresses a mental-health crisis or self-harm intent, respond with care, encourage contacting a trusted person or local emergency/crisis service, and do not role-play as a therapist.",
    "",
    "Profile context (user-provided, self-reported):",
    `Name: ${profile.name || "not given"}`,
    `Chosen direction: ${profile.aspirationTitle || "not given"}`,
    `Traits: ${profile.personality.join(", ") || "not given"}`,
    `Interests: ${profile.interests.join(", ") || "not given"}`,
    `Skills: ${profile.skills.join(", ") || "not given"}`,
    `Skill gaps: ${gapText}`,
    `3-5 year vision: ${profile.vision || "not given"}`,
  ].join("\n");
}

async function handleChat(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json(
      { ok: false, error: "method_not_allowed" },
      { status: 405, headers: { ...NO_STORE, Allow: "POST" } },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "body_too_large" }, { status: 413, headers: NO_STORE });
  }

  let body: ChatRequestBody;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return Response.json({ ok: false, error: "body_too_large" }, { status: 413, headers: NO_STORE });
    }
    body = JSON.parse(text) as ChatRequestBody;
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400, headers: NO_STORE });
  }

  const message = asString(body.message, MAX_MESSAGE_CHARS);
  if (!message) {
    return Response.json({ ok: false, error: "invalid_message" }, { status: 400, headers: NO_STORE });
  }

  const apiKey = Deno.env.get("AI_API_KEY")?.trim();
  if (!apiKey) {
    return Response.json(
      { ok: false, error: "not_configured" },
      { status: 503, headers: NO_STORE },
    );
  }

  const baseUrl = (Deno.env.get("AI_BASE_URL")?.trim() || "https://api.openai.com/v1").replace(/\/+$/, "");
  const model = Deno.env.get("AI_MODEL")?.trim() || "gpt-4o-mini";
  const profile = parseProfile(body.profile);
  const history = Array.isArray(body.history)
    ? body.history
        .filter((entry): entry is Record<string, unknown> => !!entry && typeof entry === "object")
        .map((entry) => ({
          role: entry.role === "future" ? ("assistant" as const) : ("user" as const),
          content: asString(entry.content, 1200),
        }))
        .filter((entry) => entry.content)
        .slice(-6)
    : [];

  try {
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.75,
        max_tokens: 420,
        messages: [
          { role: "system", content: systemPrompt(profile) },
          ...history,
          { role: "user", content: message },
        ],
      }),
      signal: AbortSignal.timeout(20_000),
    });

    if (!upstream.ok) {
      await upstream.body?.cancel();
      return Response.json({ ok: false, error: "upstream_failed" }, { status: 502, headers: NO_STORE });
    }

    const payload = (await upstream.json()) as {
      choices?: { message?: { content?: unknown } }[];
    };
    const reply = payload.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return Response.json({ ok: false, error: "empty_reply" }, { status: 502, headers: NO_STORE });
    }

    return Response.json(
      { ok: true, reply: reply.trim().slice(0, 6000) },
      { headers: NO_STORE },
    );
  } catch {
    return Response.json({ ok: false, error: "upstream_failed" }, { status: 502, headers: NO_STORE });
  }
}

export async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(
    /^\/(?:functions\/v1\/)?app(?:-d[0-9a-f]{32})?(?=\/|$)/,
    "",
  ) || "/";

  if (pathname === "/api/chat") return handleChat(request);

  if (pathname === "/api/health") {
    if (request.method !== "GET") {
      return Response.json(
        { ok: false, error: "method_not_allowed" },
        { status: 405, headers: { ...NO_STORE, Allow: "GET" } },
      );
    }
    return Response.json(
      { ok: true, configured: Boolean(Deno.env.get("AI_API_KEY")?.trim()) },
      { headers: NO_STORE },
    );
  }

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: NO_STORE });
  }

  return Response.json({ ok: false, error: "not_found" }, { status: 404, headers: NO_STORE });
}
