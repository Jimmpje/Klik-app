import React, { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { PALETTE } from "../theme";
import { useAuth } from "../context/AuthContext";
import { fetchMatches } from "../lib/dating";

export default function MatchesScreen({ onOpenChat, refreshKey }) {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetchMatches(user.id).then((m) => {
      setMatches(m);
      setLoading(false);
    });
  }, [user?.id, refreshKey]);

  return (
    <div style={{ height: "100%", background: PALETTE.bg, overflowY: "auto" }}>
      <div style={{ padding: "24px 20px 8px" }}>
        <h2 className="font-display" style={{ fontSize: 24, color: PALETTE.ink, margin: 0 }}>Matches</h2>
      </div>
      {!loading && matches.length === 0 ? (
        <div style={{ padding: 40, textAlign: "center" }}>
          <p className="font-body" style={{ color: PALETTE.inkSoft, fontSize: 14 }}>Nog geen matches. Ga swipen!</p>
        </div>
      ) : (
        <div style={{ padding: "8px 20px" }}>
          {matches.map((m) => {
            const gradient = m.avatar_gradient || ["#E7B7A3", "#B23A55"];
            return (
              <button
                key={m.matchId}
                onClick={() => onOpenChat(m)}
                className="font-body"
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 13, padding: "12px 8px", background: "transparent", border: "none", borderBottom: `1px solid ${PALETTE.line}`, cursor: "pointer", textAlign: "left" }}
              >
                <div style={{ width: 50, height: 50, borderRadius: "50%", background: `linear-gradient(150deg, ${gradient[0]}, ${gradient[1]})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span className="font-display" style={{ color: "#fff", fontSize: 18 }}>{(m.name || "?")[0]}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 15, color: PALETTE.ink }}>{m.name}</p>
                  <p style={{ margin: 0, fontSize: 13, color: PALETTE.inkSoft, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {m.lastMessage || "Zeg hallo 👋"}
                  </p>
                </div>
                <ChevronRight size={16} color={PALETTE.inkSoft} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
