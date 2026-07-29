import React, { useState } from "react";
import Button from "../components/Button";
import { PALETTE, inputStyle } from "../theme";
import { useAuth } from "../context/AuthContext";
import { ChevronRight } from "lucide-react";

const ALL_INTERESTS = ["Reizen", "Koken", "Muziek", "Sport", "Film", "Lezen", "Honden", "Wandelen", "Fotografie", "Wijn"];
const GRADIENTS = [
  ["#E7B7A3", "#B23A55"],
  ["#8FA398", "#5C7A63"],
  ["#D9B8D4", "#8B5A83"],
  ["#E3C088", "#B2793A"],
  ["#A3C0E7", "#3A5FB2"],
];

export default function OnboardingScreen() {
  const { saveProfile } = useAuth();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bio, setBio] = useState("");
  const [interests, setInterests] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const toggleInterest = (i) =>
    setInterests((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : cur.length < 5 ? [...cur, i] : cur));

  const steps = [
    {
      title: "Hoe heet je?",
      body: <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Voornaam" className="font-body" style={inputStyle} />,
      valid: name.trim().length > 1,
    },
    {
      title: "Wat is je leeftijd?",
      body: <input value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, ""))} placeholder="Leeftijd" className="font-body" style={inputStyle} />,
      valid: Number(age) >= 18 && Number(age) < 100,
    },
    {
      title: "Vertel iets over jezelf",
      body: <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Korte bio…" rows={4} className="font-body" style={{ ...inputStyle, resize: "none" }} />,
      valid: bio.trim().length > 3,
    },
    {
      title: "Kies je interesses",
      body: (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {ALL_INTERESTS.map((i) => (
            <button
              key={i}
              onClick={() => toggleInterest(i)}
              className="font-body"
              style={{
                padding: "9px 16px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                border: `1.5px solid ${interests.includes(i) ? PALETTE.accent : PALETTE.line}`,
                background: interests.includes(i) ? PALETTE.accentSoft : "#fff",
                color: interests.includes(i) ? PALETTE.accent : PALETTE.ink,
              }}
            >
              {i}
            </button>
          ))}
        </div>
      ),
      valid: interests.length >= 1,
    },
  ];
  const cur = steps[step];
  const isLast = step === steps.length - 1;

  const handleNext = async () => {
    if (!isLast) {
      setStep(step + 1);
      return;
    }
    setSaving(true);
    setError(null);
    const gradient = GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];
    const { error } = await saveProfile({
      name: name.trim(),
      age: Number(age),
      bio: bio.trim(),
      interests,
      avatar_gradient: gradient,
    });
    setSaving(false);
    if (error) setError("Opslaan mislukt. Probeer het nog eens.");
    // Bij succes triggert AuthContext.profile een re-render naar het hoofdscherm.
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "28px 24px", background: PALETTE.bg }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 32 }}>
        {steps.map((_, i) => (
          <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? PALETTE.accent : PALETTE.line }} />
        ))}
      </div>
      <h2 className="font-display" style={{ fontSize: 26, color: PALETTE.ink, marginBottom: 20 }}>{cur.title}</h2>
      <div style={{ flex: 1 }}>{cur.body}</div>
      {error && <p className="font-body" style={{ color: PALETTE.accent, fontSize: 13, marginBottom: 10 }}>{error}</p>}
      <Button full variant="primary" disabled={!cur.valid || saving} onClick={handleNext}>
        {saving ? "Opslaan…" : isLast ? "Klaar" : "Volgende"} <ChevronRight size={16} />
      </Button>
    </div>
  );
}
