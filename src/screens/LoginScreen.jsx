import React, { useState } from "react";
import Button from "../components/Button";
import { KlikLogo, GoogleG } from "../components/Branding";
import { PALETTE } from "../theme";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { signInWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setLoading(true);
    await signInWithGoogle();
    // De pagina wordt doorgestuurd naar Google; als er iets misgaat, zetten we loading terug.
    setLoading(false);
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "48px 28px 36px", background: PALETTE.bg }}>
      <div />
      <div style={{ textAlign: "center" }}>
        <div className="animate-pop" style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <KlikLogo height={54} />
        </div>
        <p className="font-body" style={{ color: PALETTE.inkSoft, fontSize: 15.5, lineHeight: 1.6, maxWidth: 280, margin: "0 auto" }}>
          Ontmoet mensen in jouw buurt.<br />Als het klikt, weet je het.
        </p>
      </div>
      <div>
        <Button full variant="outline" onClick={handleGoogle} disabled={loading} style={{ background: "#fff", marginBottom: 12 }}>
          <GoogleG /> {loading ? "Even geduld…" : "Doorgaan met Google"}
        </Button>
        <p className="font-body" style={{ fontSize: 12, color: PALETTE.inkSoft, textAlign: "center", marginTop: 18, lineHeight: 1.5 }}>
          Door door te gaan ga je akkoord met onze voorwaarden en het privacybeleid.
        </p>
      </div>
    </div>
  );
}
