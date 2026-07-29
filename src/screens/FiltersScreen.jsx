import React from "react";
import { ArrowLeft } from "lucide-react";
import Button from "../components/Button";
import { PALETTE } from "../theme";

const ALL_INTERESTS = ["Reizen", "Koken", "Muziek", "Sport", "Film", "Lezen", "Honden", "Wandelen"];

export default function FiltersScreen({ filters, setFilters, onClose }) {
  return (
    <div style={{ height: "100%", background: PALETTE.bg, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "20px 20px 10px" }}>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}><ArrowLeft size={20} color={PALETTE.ink} /></button>
        <h2 className="font-display" style={{ fontSize: 20, color: PALETTE.ink, margin: 0 }}>Filters</h2>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 20px" }}>
        <p className="font-body" style={{ fontSize: 13, fontWeight: 600, color: PALETTE.ink, marginBottom: 8 }}>Maximale afstand: {filters.distance} km</p>
        <input type="range" min="1" max="50" value={filters.distance} onChange={(e) => setFilters({ ...filters, distance: e.target.value })} style={{ width: "100%", marginBottom: 22, accentColor: PALETTE.accent }} />

        <p className="font-body" style={{ fontSize: 13, fontWeight: 600, color: PALETTE.ink, marginBottom: 8 }}>Leeftijd: {filters.ageMin}–{filters.ageMax}</p>
        <div style={{ display: "flex", gap: 10, marginBottom: 22 }}>
          <input type="range" min="18" max="60" value={filters.ageMin} onChange={(e) => setFilters({ ...filters, ageMin: Math.min(e.target.value, filters.ageMax) })} style={{ flex: 1, accentColor: PALETTE.accent }} />
          <input type="range" min="18" max="60" value={filters.ageMax} onChange={(e) => setFilters({ ...filters, ageMax: Math.max(e.target.value, filters.ageMin) })} style={{ flex: 1, accentColor: PALETTE.accent }} />
        </div>

        <p className="font-body" style={{ fontSize: 13, fontWeight: 600, color: PALETTE.ink, marginBottom: 8 }}>Relatievoorkeur</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap" }}>
          {["Serieus", "Casual", "Nog even kijken"].map((o) => (
            <button key={o} onClick={() => setFilters({ ...filters, preference: o })} className="font-body" style={{
              padding: "8px 14px", borderRadius: 999, fontSize: 13, fontWeight: 500, cursor: "pointer",
              border: `1.5px solid ${filters.preference === o ? PALETTE.accent : PALETTE.line}`,
              background: filters.preference === o ? PALETTE.accentSoft : "#fff",
              color: filters.preference === o ? PALETTE.accent : PALETTE.ink,
            }}>{o}</button>
          ))}
        </div>

        <p className="font-body" style={{ fontSize: 13, fontWeight: 600, color: PALETTE.ink, marginBottom: 8 }}>Interesses</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
          {ALL_INTERESTS.map((i) => (
            <button key={i} onClick={() => setFilters({ ...filters, interests: filters.interests.includes(i) ? filters.interests.filter((x) => x !== i) : [...filters.interests, i] })}
              className="font-body" style={{
                padding: "8px 14px", borderRadius: 999, fontSize: 13, fontWeight: 500, cursor: "pointer",
                border: `1.5px solid ${filters.interests.includes(i) ? PALETTE.accent : PALETTE.line}`,
                background: filters.interests.includes(i) ? PALETTE.accentSoft : "#fff",
                color: filters.interests.includes(i) ? PALETTE.accent : PALETTE.ink,
              }}>{i}</button>
          ))}
        </div>
        <p className="font-body" style={{ fontSize: 12, color: PALETTE.inkSoft, lineHeight: 1.5 }}>
          Let op: deze filters worden nu nog lokaal bewaard. Koppel ze aan de <code>fetchDeck</code> query in <code>src/lib/dating.js</code> om ze ook echt te laten filteren.
        </p>
      </div>
      <div style={{ padding: 20 }}>
        <Button full variant="primary" onClick={onClose}>Toepassen</Button>
      </div>
    </div>
  );
}
