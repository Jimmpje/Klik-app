import React from "react";
import { Heart, MessageCircle, User } from "lucide-react";
import { PALETTE } from "../theme";

export default function BottomNav({ tab, setTab, matchCount }) {
  const items = [
    { id: "swipe", icon: Heart, label: "Ontdek" },
    { id: "matches", icon: MessageCircle, label: "Matches", badge: matchCount },
    { id: "profile", icon: User, label: "Profiel" },
  ];
  return (
    <div style={{ display: "flex", borderTop: `1px solid ${PALETTE.line}`, background: "#fff" }}>
      {items.map(({ id, icon: Icon, label, badge }) => (
        <button key={id} onClick={() => setTab(id)} className="font-body" style={{
          flex: 1, padding: "11px 0 14px", background: "none", border: "none", cursor: "pointer",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 3, position: "relative",
          color: tab === id ? PALETTE.accent : PALETTE.inkSoft,
        }}>
          <Icon size={20} fill={tab === id && id === "swipe" ? PALETTE.accent : "none"} />
          <span style={{ fontSize: 11, fontWeight: 600 }}>{label}</span>
          {!!badge && <span style={{ position: "absolute", top: 6, right: "28%", width: 7, height: 7, borderRadius: "50%", background: PALETTE.accent }} />}
        </button>
      ))}
    </div>
  );
}
