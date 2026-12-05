import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { ProfileProvider, useProfile } from "@/store/ProfileContext";
import Landing from "@/pages/Landing";
import Onboarding from "@/pages/Onboarding";
import AvatarPage from "@/pages/AvatarPage";
import FuturePath from "@/pages/FuturePath";
import FutureReveal from "@/pages/FutureReveal";
import Dashboard from "@/pages/Dashboard";
import ChatPage from "@/pages/ChatPage";
import Transformation from "@/pages/Transformation";
import Missions from "@/pages/Missions";
import Privacy from "@/pages/Privacy";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

function RequireProfile({ children }: { children: React.ReactNode }) {
  const { profile, ready } = useProfile();
  if (!ready) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-lavender border-t-grape-deep" />
          <p className="hand text-xl text-ink-soft">opening your journal…</p>
        </div>
      </div>
    );
  }
  if (!profile) return <Navigate to="/onboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/onboard" element={<Onboarding />} />
      <Route
        path="/avatar"
        element={
          <RequireProfile>
            <AvatarPage />
          </RequireProfile>
        }
      />
      <Route
        path="/future-path"
        element={
          <RequireProfile>
            <FuturePath />
          </RequireProfile>
        }
      />
      <Route
        path="/future-reveal"
        element={
          <RequireProfile>
            <FutureReveal />
          </RequireProfile>
        }
      />
      <Route
        path="/dashboard"
        element={
          <RequireProfile>
            <Dashboard />
          </RequireProfile>
        }
      />
      <Route
        path="/dashboard/chat"
        element={
          <RequireProfile>
            <ChatPage />
          </RequireProfile>
        }
      />
      <Route
        path="/dashboard/missions"
        element={
          <RequireProfile>
            <Missions />
          </RequireProfile>
        }
      />
      <Route
        path="/dashboard/transformation"
        element={
          <RequireProfile>
            <Transformation />
          </RequireProfile>
        }
      />
      <Route path="/dashboard/privacy" element={<Privacy />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ProfileProvider>
      <BrowserRouter>
        <MotionConfig reducedMotion="user">
          <ScrollToTop />
          <AppRoutes />
        </MotionConfig>
        <Toaster
          position="top-center"
          closeButton
          toastOptions={{
            style: {
              fontFamily: "var(--site-font)",
              border: "2px solid #282333",
              borderRadius: "16px",
              background: "#FFFDF8",
              color: "#282333",
            },
          }}
        />
      </BrowserRouter>
    </ProfileProvider>
  );
}
