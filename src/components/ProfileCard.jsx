import React from "react";
import { MapPin } from "lucide-react";
import { PALETTE } from "../theme";

export default function ProfileCard({ profile, style }) {
  const gradient = profile.avatar_gradient || ["#E7B7A3", "#B23A55"];
  return (
    <div className="card-shadow" style={{ position: "absolute", inset: 0, borderRadius: 24, overflow: "hidden", background: PALETTE.surface, ...style }}>
      <div style={{ height: "62%", background: `linear-gradient(150deg, ${gradient[0]}, ${gradient[1]})`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <span className="font-display" style={{ fontSize: 96, color: "rgba(255,255,255,0.9)" }}>{(profile.name || "?")[0]}</span>
        {profile.city && (
          <div style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.85)", borderRadius: 999, padding: "5px 12px", display: "flex", alignItems: "center", gap: 4 }}>
            <MapPin size={12} color={PALETTE.ink} />
            <span className="font-body" style={{ fontSize: 12, fontWeight: 500 }}>{profile.city}</span>
          </div>
        )}
      </div>
      <div style={{ padding: "18px 20px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <h3 className="font-display" style={{ fontSize: 22, color: PALETTE.ink, margin: 0 }}>{profile.name}</h3>
          <span className="font-body" style={{ fontSize: 17, color: PALETTE.inkSoft }}>{profile.age}</span>
        </div>
        <p className="font-body" style={{ fontSize: 14, color: PALETTE.ink, lineHeight: 1.5, margin: "8px 0 12px" }}>{profile.bio}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {(profile.interests || []).map((i) => (
            <span key={i} className="font-body" style={{ fontSize: 12, fontWeight: 500, padding: "5px 11px", borderRadius: 999, background: PALETTE.accentSoft, color: PALETTE.accent }}>{i}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
