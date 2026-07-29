import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send, Flag, Ban } from "lucide-react";
import { PALETTE, inputStyle, circleBtn } from "../theme";
import { useAuth } from "../context/AuthContext";
import { fetchMessages, sendMessage, subscribeToMessages, blockUser, reportUser } from "../lib/dating";

const menuItemStyle = {
  display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "11px 16px", background: "none",
  border: "none", cursor: "pointer", fontSize: 13.5, color: PALETTE.ink, whiteSpace: "nowrap",
};

export default function ChatScreen({ match, onBack, onBlocked }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    fetchMessages(match.matchId).then(setMessages);
    const unsubscribe = subscribeToMessages(match.matchId, (msg) => {
      setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
    });
    return unsubscribe;
  }, [match.matchId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const send = async () => {
    if (!text.trim()) return;
    const content = text.trim();
    setText("");
    await sendMessage(match.matchId, user.id, content);
    // De realtime subscription hierboven vult 'messages' aan zodra Supabase het bevestigt.
  };

  const handleBlock = async () => {
    await blockUser(user.id, match.id);
    setMenuOpen(false);
    onBlocked?.(match);
  };
  const handleReport = async () => {
    await reportUser(user.id, match.id);
    setMenuOpen(false);
  };

  const gradient = match.avatar_gradient || ["#E7B7A3", "#B23A55"];

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: PALETTE.bg }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 16px", borderBottom: `1px solid ${PALETTE.line}`, background: "#fff", position: "relative" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer" }}><ArrowLeft size={20} color={PALETTE.ink} /></button>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(150deg, ${gradient[0]}, ${gradient[1]})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span className="font-display" style={{ color: "#fff", fontSize: 14 }}>{(match.name || "?")[0]}</span>
        </div>
        <span className="font-body" style={{ fontWeight: 600, fontSize: 15, color: PALETTE.ink, flex: 1 }}>{match.name}</span>
        <button onClick={() => setMenuOpen((o) => !o)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: PALETTE.inkSoft }}>⋮</button>
        {menuOpen && (
          <div style={{ position: "absolute", top: 54, right: 12, background: "#fff", borderRadius: 12, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.25)", overflow: "hidden", zIndex: 10 }}>
            <button onClick={handleReport} className="font-body" style={menuItemStyle}><Flag size={14} /> Rapporteren</button>
            <button onClick={handleBlock} className="font-body" style={{ ...menuItemStyle, color: PALETTE.accent }}><Ban size={14} /> Blokkeren</button>
          </div>
        )}
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <span className="font-body" style={{ fontSize: 12, color: PALETTE.inkSoft, background: PALETTE.accentSoft, padding: "5px 12px", borderRadius: 999 }}>
            Jullie matchten · wees aardig
          </span>
        </div>
        {messages.map((m) => (
          <div key={m.id} style={{ display: "flex", justifyContent: m.sender_id === user.id ? "flex-end" : "flex-start", marginBottom: 8 }}>
            <div className="font-body" style={{
              maxWidth: "72%", padding: "10px 14px", borderRadius: 16, fontSize: 14.5, lineHeight: 1.4,
              background: m.sender_id === user.id ? PALETTE.ink : "#fff",
              color: m.sender_id === user.id ? "#fff" : PALETTE.ink,
              border: m.sender_id === user.id ? "none" : `1px solid ${PALETTE.line}`,
            }}>{m.content}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div style={{ display: "flex", gap: 10, padding: 14, borderTop: `1px solid ${PALETTE.line}`, background: "#fff" }}>
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Typ een bericht…" className="font-body" style={{ ...inputStyle, flex: 1 }} />
        <button onClick={send} style={{ ...circleBtn(PALETTE.accent, PALETTE.accent), width: 46, height: 46 }}>
          <Send size={17} color="#fff" />
        </button>
      </div>
    </div>
  );
}
