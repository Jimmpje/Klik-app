import React from "react";
import { PALETTE } from "../theme";

export default function Button({ children, onClick, variant = "primary", full, style = {}, disabled }) {
  const base = {
    fontFamily: "'Work Sans', sans-serif",
    fontWeight: 600,
    fontSize: 15,
    padding: "13px 22px",
    borderRadius: 999,
    border: "none",
    cursor: disabled ? "default" : "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: full ? "100%" : "auto",
    opacity: disabled ? 0.5 : 1,
    transition: "transform 0.15s ease, box-shadow 0.15s ease",
  };
  const variants = {
    primary: { background: PALETTE.ink, color: "#fff" },
    accent: { background: PALETTE.accent, color: "#fff" },
    outline: { background: "transparent", color: PALETTE.ink, border: `1.5px solid ${PALETTE.line}` },
    ghost: { background: "transparent", color: PALETTE.inkSoft },
  };
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
  );
}
