import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { PALETTE } from "./theme";

import LoginScreen from "./screens/LoginScreen";
import OnboardingScreen from "./screens/OnboardingScreen";
import SwipeScreen from "./screens/SwipeScreen";
import MatchesScreen from "./screens/MatchesScreen";
import ChatScreen from "./screens/ChatScreen";
import FiltersScreen from "./screens/FiltersScreen";
import ProfileScreen from "./screens/ProfileScreen";
import BottomNav from "./components/BottomNav";
import MatchOverlay from "./components/MatchOverlay";

function AppShell() {
  const { session, profile, profileLoading } = useAuth();
  const [tab, setTab] = useState("swipe");
  const [activeChat, setActiveChat] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [matchPopup, setMatchPopup] = useState(null);
  const [matchesRefreshKey, setMatchesRefreshKey] = useState(0);
  const [filters, setFilters] = useState({ distance: 25, ageMin: 20, ageMax: 40, preference: "Serieus", interests: [] });

  let content;

  if (session === undefined) {
    // Sessie wordt nog opgehaald bij het opstarten.
    content = <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: PALETTE.inkSoft }}>Laden…</div>;
  } else if (!session) {
    content = <LoginScreen />;
  } else if (profileLoading) {
    content = <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: PALETTE.inkSoft }}>Laden…</div>;
  } else if (!profile) {
    content = <OnboardingScreen />;
  } else {
    content = (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
        <div style={{ flex: 1, minHeight: 0, position: "relative" }}>
          {activeChat ? (
            <ChatScreen
              match={activeChat}
              onBack={() => setActiveChat(null)}
              onBlocked={() => { setActiveChat(null); setMatchesRefreshKey((k) => k + 1); }}
            />
          ) : showFilters ? (
            <FiltersScreen filters={filters} setFilters={setFilters} onClose={() => setShowFilters(false)} />
          ) : tab === "swipe" ? (
            <SwipeScreen onOpenFilters={() => setShowFilters(true)} onMatch={(p) => { setMatchPopup(p); setMatchesRefreshKey((k) => k + 1); }} />
          ) : tab === "matches" ? (
            <MatchesScreen onOpenChat={setActiveChat} refreshKey={matchesRefreshKey} />
          ) : (
            <ProfileScreen onOpenSettings={() => {}} />
          )}

          {matchPopup && (
            <MatchOverlay
              profile={matchPopup}
              onClose={() => setMatchPopup(null)}
              onMessage={() => { setTab("matches"); setMatchPopup(null); }}
            />
          )}
        </div>
        {!activeChat && !showFilters && <BottomNav tab={tab} setTab={setTab} matchCount={0} />}
      </div>
    );
  }

  return (
    <div style={{ width: "100%", maxWidth: 390, height: "100vh", maxHeight: 780, margin: "20px auto", borderRadius: 32, overflow: "hidden", position: "relative", background: PALETTE.bg, boxShadow: "0 30px 70px -25px rgba(36,30,27,0.4)", border: "8px solid #1a1512" }}>
      {content}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
