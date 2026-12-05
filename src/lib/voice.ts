export interface SpeechResultLike {
  isFinal: boolean;
  0: { transcript: string };
}

interface SpeechResultListLike {
  length: number;
  [index: number]: SpeechResultLike;
}

export interface SpeechResultEventLike {
  resultIndex: number;
  results: SpeechResultListLike;
}

export interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: (() => void) | null;
  onresult: ((event: SpeechResultEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type RecognitionCtor = new () => SpeechRecognitionLike;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const scope = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition ?? null;
}

export function speechInputSupported(): boolean {
  return recognitionCtor() !== null;
}

export function speechOutputSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

export function createRecognition(): SpeechRecognitionLike | null {
  const Ctor = recognitionCtor();
  if (!Ctor) return null;
  try {
    return new Ctor();
  } catch {
    return null;
  }
}

export const VOICE_ERROR_NOTES: Record<string, string> = {
  "not-allowed": "Microphone permission was blocked. Allow it in your browser settings, then try again.",
  "service-not-allowed": "Your browser blocked the speech service. You can still type.",
  "audio-capture": "No microphone was found. You can still type.",
  network: "The speech service couldn't be reached. Check your connection or keep typing.",
  "no-speech": "",
  aborted: "",
};

export function stopSpeaking(): void {
  if (speechOutputSupported()) window.speechSynthesis.cancel();
}

/** Speaks a reply with the device's own voices; no audio leaves the browser. */
export function speakReply(
  text: string,
  handlers: { onStart: () => void; onEnd: () => void },
): void {
  if (!speechOutputSupported()) return;
  const clean = text
    .replace(/[`*_#>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1400);
  if (!clean) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(clean);
  const voices = window.speechSynthesis.getVoices();
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith("en"));
  const preferred =
    english.find((voice) => /samantha|aria|jenny|zira|female|google uk english female/i.test(voice.name)) ??
    english[0] ??
    voices[0];
  if (preferred) utterance.voice = preferred;
  utterance.lang = preferred?.lang || "en-US";
  utterance.rate = 1.02;
  utterance.pitch = 1.04;

  let finished = false;
  const end = () => {
    if (finished) return;
    finished = true;
    handlers.onEnd();
  };
  utterance.onstart = handlers.onStart;
  utterance.onend = end;
  utterance.onerror = end;
  window.speechSynthesis.speak(utterance);
}
