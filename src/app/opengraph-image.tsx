import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Abdullah Emin Kal — Matematik Mühendisi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const paper = "#0C1521";
  const ink = "#ECE6DA";
  const inkSoft = "#93A1B5";
  const teal = "#3DAFA6";
  const terra = "#D2714F";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          backgroundColor: paper,
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 44, left: 44, width: 22, height: 22, borderTop: `3px solid ${teal}`, borderLeft: `3px solid ${teal}`, display: "flex" }} />
        <div style={{ position: "absolute", bottom: 44, right: 44, width: 22, height: 22, borderBottom: `3px solid ${teal}`, borderRight: `3px solid ${teal}`, display: "flex" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 14, color: teal, fontSize: 24, letterSpacing: 3, fontWeight: 700 }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, border: `3px solid ${teal}`, display: "flex" }} />
          <div style={{ display: "flex" }}>MATEMATİK MÜHENDİSİ · SARIYER / İSTANBUL</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 118, fontWeight: 800, color: ink, letterSpacing: -3, lineHeight: 1 }}>
            Abdullah Emin<span style={{ color: terra, display: "flex" }}>&nbsp;Kal.</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 36, color: inkSoft, fontWeight: 400 }}>
            Analitik düşünceli matematik mühendisi
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: inkSoft, fontWeight: 400 }}>
          <div style={{ display: "flex" }}>github.com/emin-cool</div>
          <div style={{ display: "flex", fontWeight: 700, color: ink, letterSpacing: 4 }}>A / E / K</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
