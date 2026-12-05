import { AppHeader, DemoBanner } from "@/components/layout";
import { ChatInterface } from "@/components/ChatInterface";
import { SectionLabel } from "@/components/doodle/Decor";
import { useProfile } from "@/store/ProfileContext";

export default function ChatPage() {
  const { profile } = useProfile();
  if (!profile) return null;

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <AppHeader />
      <DemoBanner />
      <main className="site-shell flex min-h-0 w-full flex-1 flex-col py-4">
        <div className="mb-3 shrink-0">
          <SectionLabel>a conversation across the page</SectionLabel>
          <h1 className="headline mt-0.5 text-2xl font-bold text-ink sm:text-3xl">Talk to Future Me</h1>
          <p className="mt-1 max-w-2xl text-sm font-semibold text-ink-soft">
            Say something below — {profile.future.title} answers out loud, with honest boundaries
            about what it can and can't know.
          </p>
        </div>
        <ChatInterface />
      </main>
    </div>
  );
}
