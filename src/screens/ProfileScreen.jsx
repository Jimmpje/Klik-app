import React from "react";
import { ShieldCheck, User, SlidersHorizontal, ChevronRight, LogOut } from "lucide-react";
import { PALETTE } from "../theme";
import { useAuth } from "../context/AuthContext";

export default function ProfileScreen({ onOpenSettings }) {
  const { profile, signOut } = useAuth();
  if (!profile) return null;
  const gradient = profile.avatar_gradient || ["#E7B7A3", "#B23A55"];

  return (
    <div style={{ height: "100%", background: PALETTE.bg, overflowY: "auto" }}>
      <div style={{ padding: "28px 20px", textAlign: "center" }}>
        <div style={{ width: 92, height: 92, borderRadius: "50%", margin: "0 auto 14px", background: `linear-gradient(150deg, ${gradient[0]}, ${gradient[1]})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span className="font-display" style={{ color: "#fff", fontSize: 34 }}>{(profile.name || "?")[0]}</span>
        </div>
        <h2 className="font-display" style={{ fontSize: 22, color: PALETTE.ink, margin: "0 0 2px" }}>{profile.name}, {profile.age}</h2>
        <p className="font-body" style={{ fontSize: 13.5, color: PALETTE.inkSoft, margin: "0 0 4px" }}>{profile.bio}</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
          {(profile.interests || []).map((i) => (
            <span key={i} className="font-body" style={{ fontSize: 12, fontWeight: 500, padding: "5px 11px", borderRadius: 999, background: PALETTE.accentSoft, color: PALETTE.accent }}>{i}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: "0 20px" }}>
        {[
          { icon: ShieldCheck, label: "Veiligheid & privacy" },
          { icon: User, label: "Profiel bewerken" },
          { icon: SlidersHorizontal, label: "Voorkeuren" },
        ].map(({ icon: Icon, label }) => (
          <button key={label} onClick={onOpenSettings} className="font-body" style={{
            width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 6px",
            background: "none", border: "none", borderBottom: `1px solid ${PALETTE.line}`, cursor: "pointer", textAlign: "left", fontSize: 14.5, color: PALETTE.ink,
          }}>
            <Icon size={17} color={PALETTE.inkSoft} /> {label} <ChevronRight size={15} color={PALETTE.inkSoft} style={{ marginLeft: "auto" }} />
          </button>
        ))}
        <button onClick={signOut} className="font-body" style={{
          width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 6px",
          background: "none", border: "none", cursor: "pointer", textAlign: "left", fontSize: 14.5, color: PALETTE.accent,
        }}>
          <LogOut size={17} color={PALETTE.accent} /> Uitloggen
        </button>
      </div>
    </div>
  );
}
