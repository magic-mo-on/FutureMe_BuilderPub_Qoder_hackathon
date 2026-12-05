import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  AudioLines,
  Mic,
  MicOff,
  RefreshCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { DoodleAvatar } from "@/components/doodle/DoodleAvatar";
import { requestRemoteReply } from "@/lib/api";
import { generateFutureAvatar, replyAsFutureSelf } from "@/lib/engine";
import { SUGGESTED_PROMPTS } from "@/lib/engine/chat";
import {
  VOICE_ERROR_NOTES,
  createRecognition,
  speakReply,
  speechInputSupported,
  speechOutputSupported,
  stopSpeaking,
  type SpeechRecognitionLike,
} from "@/lib/voice";
import { useProfile } from "@/store/ProfileContext";

export function ChatInterface() {
  const { profile, addMessage, clearChat } = useProfile();
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);
  const [voiceMode, setVoiceMode] = useState(true);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceNote, setVoiceNote] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const listeningRef = useRef(false);
  const voiceModeRef = useRef(true);
  const micArmedRef = useRef(false);
  const thinkingRef = useRef(false);
  const micBlockedRef = useRef(false);
  const restartTimerRef = useRef<number | null>(null);
  const sendRef = useRef<(text: string) => Promise<void>>(async () => {});

  const inputSupported = speechInputSupported();
  const outputSupported = speechOutputSupported();

  const stopListening = useCallback(() => {
    listeningRef.current = false;
    setListening(false);
    recognitionRef.current?.stop();
  }, []);

  const startListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition || listeningRef.current || thinkingRef.current || micBlockedRef.current) return;
    stopSpeaking();
    setSpeaking(false);
    setVoiceNote("");
    try {
      recognition.start();
      listeningRef.current = true;
      setListening(true);
    } catch {
      listeningRef.current = false;
      setListening(false);
    }
  }, []);

  const speakMessage = useCallback(
    (text: string, resumeListening = true) => {
      if (!outputSupported) {
        setVoiceNote("Speech playback isn't available in this browser.");
        return;
      }
      stopListening();
      speakReply(text, {
        onStart: () => setSpeaking(true),
        onEnd: () => {
          setSpeaking(false);
          if (
            resumeListening &&
            voiceModeRef.current &&
            micArmedRef.current &&
            inputSupported &&
            !micBlockedRef.current
          ) {
            restartTimerRef.current = window.setTimeout(() => startListening(), 420);
          }
        },
      });
    },
    [inputSupported, outputSupported, startListening, stopListening],
  );

  useEffect(() => {
    const recognition = createRecognition();
    if (!recognition) return;
    recognition.lang = navigator.language || "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onstart = () => {
      listeningRef.current = true;
      setListening(true);
    };
    recognition.onresult = (event) => {
      let finalText = "";
      let interim = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const transcript = result[0]?.transcript ?? "";
        if (result.isFinal) finalText += transcript;
        else interim += transcript;
      }
      if (interim) setInput(interim);
      if (finalText.trim()) {
        setInput("");
        listeningRef.current = false;
        setListening(false);
        void sendRef.current(finalText.trim());
      }
    };
    recognition.onerror = (event) => {
      listeningRef.current = false;
      setListening(false);
      const note = VOICE_ERROR_NOTES[event.error];
      if (note) {
        micBlockedRef.current = true;
        setVoiceNote(
          voiceModeRef.current
            ? `${note} Replies still play aloud; allow the mic and tap it to retry.`
            : note,
        );
      }
    };
    recognition.onend = () => {
      listeningRef.current = false;
      setListening(false);
    };
    recognitionRef.current = recognition;

    return () => {
      recognition.onstart = null;
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      try {
        recognition.abort();
      } catch {
        // the engine may already be stopped
      }
      recognitionRef.current = null;
      stopSpeaking();
      if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current);
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [profile?.chat.length, thinking]);

  if (!profile) return null;

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || thinking) return;
    if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current);
    setInput("");
    stopListening();
    addMessage("user", text);
    setThinking(true);
    thinkingRef.current = true;
    let replyToSpeak: string | null = null;
    try {
      const remote = await requestRemoteReply(profile, text);
      await new Promise((resolve) => window.setTimeout(resolve, remote ? 350 : 700));
      const reply = remote ?? replyAsFutureSelf(profile, text);
      addMessage("future", reply);
      replyToSpeak = reply;
    } finally {
      setThinking(false);
      thinkingRef.current = false;
      inputRef.current?.focus();
    }
    if (replyToSpeak && voiceModeRef.current) speakMessage(replyToSpeak);
  };
  sendRef.current = send;

  const toggleVoiceMode = () => {
    if (voiceModeRef.current) {
      voiceModeRef.current = false;
      setVoiceMode(false);
      micBlockedRef.current = false;
      stopListening();
      stopSpeaking();
      setSpeaking(false);
      setVoiceNote("");
      return;
    }
    if (!inputSupported && !outputSupported) {
      setVoiceNote("Voice mode isn't supported in this browser. You can still type.");
      return;
    }
    voiceModeRef.current = true;
    setVoiceMode(true);
    setVoiceNote("");
    if (!inputSupported) {
      setVoiceNote("This browser can read replies aloud, but can't listen. Type below.");
      return;
    }
    if (!outputSupported) setVoiceNote("This browser can listen, but can't speak replies aloud.");
    micArmedRef.current = true;
    micBlockedRef.current = false;
    startListening();
  };

  const futureAvatar = generateFutureAvatar(profile);
  const firstName = profile.name.trim().split(/\s+/)[0] || "you";
  const latestReply = [...profile.chat].reverse().find((message) => message.role === "future");
  const status = speaking
    ? "talking to you…"
    : listening
      ? "listening…"
      : thinking
        ? "thinking it over…"
        : "ready when you are";

  return (
    <div className="paper-card mx-auto flex h-auto min-h-0 w-full max-w-3xl flex-1 flex-col overflow-hidden">
      <div className="relative flex shrink-0 items-center gap-4 border-b border-ink/10 bg-gradient-to-r from-lavender/35 via-white to-sky/30 px-4 py-3 sm:px-5">
        <div className="relative shrink-0">
          <div className="h-[9.5rem] w-[8.3rem] overflow-hidden rounded-2xl border-2 border-ink/15 bg-white sm:h-[10.5rem] sm:w-[9.2rem]">
            <DoodleAvatar
              spec={futureAvatar}
              className="h-auto w-full"
              title="Your imagined future self"
              speaking={speaking}
            />
          </div>
          {speaking || listening ? (
            <span className="absolute bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border-2 border-ink bg-butter px-2 py-0.5 text-[0.55rem] font-extrabold uppercase tracking-wider text-ink shadow-[2px_2px_0_rgba(40,35,51,0.2)]">
              <span className="flex items-end gap-0.5" aria-hidden="true">
                {[0, 1, 2].map((bar) => (
                  <span
                    key={bar}
                    className="voice-bar"
                    style={{ animationDelay: `${bar * 0.12}s` }}
                  />
                ))}
              </span>
              {speaking ? "talking" : "listening"}
            </span>
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <p className="hand text-sm text-grape-deep">your imagined future self</p>
          <p className="truncate text-lg font-extrabold text-ink">Future {firstName}</p>
          <p className="text-xs font-bold text-ink-soft">{status}</p>
          <p className="mt-1 text-[0.68rem] font-semibold leading-snug text-ink-soft/80">
            A direction from what you shared — not a prediction, not a memory.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              className={`flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-[0.68rem] font-extrabold transition-colors ${
                voiceMode
                  ? "border-ink bg-lavender text-ink shadow-[2px_2px_0_rgba(40,35,51,0.22)]"
                  : "border-ink/25 bg-white text-ink-soft hover:border-ink hover:text-ink"
              }`}
              aria-pressed={voiceMode}
              title={voiceMode ? "Mute spoken replies" : "Unmute spoken replies"}
              onClick={toggleVoiceMode}
            >
              <AudioLines className="h-3.5 w-3.5" />
              {voiceMode ? "Voice on" : "Voice off"}
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-full border-2 border-ink/25 bg-white px-2.5 py-1 text-[0.68rem] font-extrabold text-ink transition-colors hover:border-ink hover:bg-lavender/50 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!outputSupported || thinking || !latestReply}
              onClick={() => {
                if (latestReply) speakMessage(latestReply.content, false);
              }}
            >
              <Volume2 className="h-3.5 w-3.5" />
              {speaking ? "Talking…" : "Hear me"}
            </button>
          </div>
        </div>

        <div className="self-start">
          {resetConfirm ? (
            <div className="flex flex-col items-end gap-1">
              <span className="text-[0.6rem] font-bold text-ink-soft">Clear chat?</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="rounded-full bg-ink px-2 py-0.5 text-[0.6rem] font-bold text-cream"
                  onClick={() => {
                    clearChat();
                    stopListening();
                    stopSpeaking();
                    setSpeaking(false);
                    setResetConfirm(false);
                  }}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className="rounded-full border border-ink/30 p-0.5"
                  aria-label="Cancel clearing chat"
                  onClick={() => setResetConfirm(false)}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="flex items-center gap-1 rounded-full border border-ink/20 bg-white/80 px-2 py-1 text-[0.62rem] font-bold text-ink-soft transition-colors hover:border-ink hover:text-ink"
              title="Start a new chat"
              onClick={() => setResetConfirm(true)}
            >
              <RefreshCcw className="h-3 w-3" />
              <span className="hidden sm:inline">New</span>
            </button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="thin-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-3">
          {profile.chat.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "future" ? (
                <span className="mr-2 mt-1 hidden h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-gradient-to-br from-lavender to-sky sm:grid">
                  <Sparkles className="h-3 w-3 text-ink" />
                </span>
              ) : null}
              <div
                className={`max-w-[85%] whitespace-pre-line text-[0.9rem] font-semibold leading-relaxed ${
                  message.role === "user"
                    ? "rounded-[20px_20px_6px_20px] border-2 border-ink bg-ink px-4 py-2.5 text-cream"
                    : "rounded-[20px_20px_20px_6px] border-2 border-ink/15 bg-white px-4 py-2.5 text-ink shadow-[2px_3px_0_rgba(40,35,51,0.06)]"
                }`}
              >
                {message.content}
              </div>
              {message.role === "future" && outputSupported ? (
                <button
                  type="button"
                  className="mt-1 ml-1.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/25 bg-white text-ink-soft transition-colors hover:border-ink hover:text-ink"
                  aria-label="Read this reply aloud"
                  title="Read this reply aloud"
                  onClick={() => speakMessage(message.content, false)}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          ))}

          {thinking ? (
            <div className="flex justify-start">
              <span className="mr-2 mt-1 hidden h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-gradient-to-br from-lavender to-sky sm:grid">
                <Sparkles className="h-3 w-3 text-ink" />
              </span>
              <div className="flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-white px-4 py-2.5">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-2 w-2 rounded-full bg-grape-deep"
                    style={{ animation: `typing-dot 1.1s ${dot * 0.16}s infinite ease-in-out` }}
                  />
                ))}
                <span className="ml-1 text-xs font-bold text-ink-soft">sketching a reply…</span>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="shrink-0 border-t border-ink/10 bg-white/60 p-3">
        {!thinking && profile.chat.length <= 3 ? (
          <div className="thin-scroll mb-2 flex gap-1.5 overflow-x-auto pb-1">
            {SUGGESTED_PROMPTS.slice(0, 4).map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="shrink-0 rounded-full border border-ink/20 bg-white px-2.5 py-1 text-[0.68rem] font-bold text-ink-soft transition-colors hover:border-ink hover:bg-lavender/40 hover:text-ink"
                onClick={() => {
                  void send(prompt);
                }}
              >
                {prompt}
              </button>
            ))}
          </div>
        ) : null}
        <div className="flex items-end gap-2 rounded-2xl border-2 border-ink/20 bg-white p-1.5 focus-within:border-grape-deep">
          <label className="sr-only" htmlFor="chat-input">
            Message your future self
          </label>
          <textarea
            id="chat-input"
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send(input);
              }
            }}
            placeholder={listening ? "Listening… speak, then pause." : "Say something to your future self…"}
            className="max-h-32 min-h-[2.5rem] flex-1 resize-none bg-transparent px-2 py-2 text-sm font-semibold text-ink outline-none placeholder:text-ink-soft/60"
          />
          <button
            type="button"
            className={`h-10 w-10 shrink-0 rounded-full border-2 p-0 transition-colors ${
              listening
                ? "animate-pulse border-ink bg-peach text-ink shadow-[2px_2px_0_rgba(40,35,51,0.3)]"
                : "border-ink/25 bg-white text-ink-soft hover:border-ink hover:text-ink"
            }`}
            aria-label={listening ? "Stop listening" : "Speak your message"}
            aria-pressed={listening}
            title={
              inputSupported
                ? listening
                  ? "Stop listening"
                  : "Speak your message"
                : "Voice input isn't supported in this browser"
            }
            disabled={!inputSupported || thinking}
            onClick={() => {
              if (listening) {
                stopListening();
              } else {
                micArmedRef.current = true;
                micBlockedRef.current = false;
                startListening();
              }
            }}
          >
            {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </button>
          <button
            type="button"
            className="btn-ink h-10 w-10 shrink-0 p-0"
            aria-label="Send message"
            disabled={!input.trim() || thinking}
            onClick={() => {
              void send(input);
            }}
          >
            <ArrowUp className="h-5 w-5" strokeWidth={2.6} />
          </button>
        </div>
        {voiceNote ? (
          <p className="mt-1.5 px-1 text-[0.65rem] font-bold leading-relaxed text-[#A4475B]">
            {voiceNote}
          </p>
        ) : (
          <p className="mt-1.5 px-1 text-[0.65rem] font-semibold leading-relaxed text-ink-soft/75">
            {voiceMode
              ? "Replies play aloud on this device · tap the mic to talk · Enter to send."
              : "Voice is muted · tap Voice on to hear replies · Enter to send."}
          </p>
        )}
      </div>
    </div>
  );
}
