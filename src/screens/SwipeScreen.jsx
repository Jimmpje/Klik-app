import React, { useEffect, useState } from "react";
import { Heart, X, SlidersHorizontal } from "lucide-react";
import ProfileCard from "../components/ProfileCard";
import { PALETTE, circleBtn } from "../theme";
import { KlikLogo } from "../components/Branding";
import { useAuth } from "../context/AuthContext";
import { fetchDeck, recordSwipe } from "../lib/dating";

export default function SwipeScreen({ onOpenFilters, onMatch }) {
  const { user } = useAuth();
  const [deck, setDeck] = useState([]);
  const [loading, setLoading] = useState(true);
  const [anim, setAnim] = useState(null);

  useEffect(() => {
    load();
  }, [user?.id]);

  async function load() {
    if (!user) return;
    setLoading(true);
    const profiles = await fetchDeck(user.id);
    setDeck(profiles);
    setLoading(false);
  }

  const handle = async (dir) => {
    if (anim || !deck[0]) return;
    setAnim(dir);
    const swiped = deck[0];
    setTimeout(async () => {
      setDeck((d) => d.slice(1));
      setAnim(null);
      const { matched } = await recordSwipe(user.id, swiped.id, dir === "right" ? "like" : "pass");
      if (matched) onMatch(swiped);
    }, 260);
  };

  const top = deck[0];
  const next = deck[1];

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: PALETTE.bg }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 20px 8px" }}>
        <KlikLogo height={26} />
        <button onClick={onOpenFilters} style={{ background: "#fff", border: `1.5px solid ${PALETTE.line}`, borderRadius: 12, padding: 9, cursor: "pointer" }}>
          <SlidersHorizontal size={17} color={PALETTE.ink} />
        </button>
      </div>
      <div style={{ flex: 1, position: "relative", padding: "10px 20px 8px" }}>
        {!loading && !top && (
          <div style={{ position: "absolute", inset: 20, borderRadius: 24, border: `1.5px dashed ${PALETTE.line}`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8, textAlign: "center", padding: 24 }}>
            <Heart size={30} color={PALETTE.inkSoft} />
            <p className="font-body" style={{ color: PALETTE.inkSoft, fontSize: 14 }}>Even geen nieuwe profielen meer.<br />Kom later terug of pas je filters aan.</p>
          </div>
        )}
        {next && <ProfileCard profile={next} style={{ transform: "scale(0.96) translateY(10px)", opacity: 0.7 }} />}
        {top && (
          <ProfileCard
            profile={top}
            style={{
              transition: anim ? "transform 0.26s ease, opacity 0.26s ease" : "none",
              transform: anim === "right" ? "translateX(120%) rotate(12deg)" : anim === "left" ? "translateX(-120%) rotate(-12deg)" : "translateX(0)",
              opacity: anim ? 0 : 1,
            }}
          />
        )}
      </div>
      {top && (
        <div style={{ display: "flex", justifyContent: "center", gap: 20, padding: "8px 20px 22px" }}>
          <button onClick={() => handle("left")} style={circleBtn("#fff", PALETTE.line)}><X size={24} color={PALETTE.inkSoft} /></button>
          <button onClick={() => handle("right")} style={circleBtn(PALETTE.accent, PALETTE.accent)}><Heart size={24} color="#fff" fill="#fff" /></button>
        </div>
      )}
    </div>
  );
}
