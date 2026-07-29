import React from "react";
import { Heart, MessageCircle } from "lucide-react";
import Button from "../components/Button";
import { PALETTE } from "../theme";

export default function MatchOverlay({ profile, onClose, onMessage }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(36,30,27,0.88)", zIndex: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center" }}>
      <div className="animate-pop">
        <Heart size={44} color="#fff" fill={PALETTE.accent} style={{ marginBottom: 14 }} />
      </div>
      <h2 className="font-display" style={{ color: "#fff", fontSize: 30, marginBottom: 6 }}>Het klikt!</h2>
      <p className="font-body" style={{ color: "rgba(255,255,255,0.8)", fontSize: 14.5, marginBottom: 30 }}>
        Jij en {profile.name} hebben elkaar geliked.
      </p>
      <Button full variant="accent" onClick={onMessage} style={{ marginBottom: 10, maxWidth: 260 }}>
        <MessageCircle size={16} /> Stuur een bericht
      </Button>
      <Button full variant="ghost" onClick={onClose} style={{ maxWidth: 260, color: "#fff" }}>Verder swipen</Button>
    </div>
  );
}
