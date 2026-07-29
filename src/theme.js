export const PALETTE = {
  bg: "#FAF6F1",
  surface: "#FFFFFF",
  ink: "#241E1B",
  inkSoft: "#6B6058",
  accent: "#B23A55",
  accentSoft: "#F1D9DD",
  sage: "#5C7A63",
  line: "#E9E1D9",
};

export const inputStyle = {
  width: "100%",
  padding: "13px 16px",
  borderRadius: 14,
  border: `1.5px solid ${PALETTE.line}`,
  fontSize: 15,
  outline: "none",
  background: "#fff",
  color: PALETTE.ink,
  boxSizing: "border-box",
};

export const circleBtn = (bg, border) => ({
  width: 58,
  height: 58,
  borderRadius: "50%",
  background: bg,
  border: `1.5px solid ${border}`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  boxShadow: "0 8px 20px -8px rgba(36,30,27,0.3)",
});
