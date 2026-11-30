import { ImageResponse } from "next/og";

export const alt = "Kapil Jadhav — React Native Developer & Frontend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#080B16",
          backgroundImage:
            "radial-gradient(circle at 0% 0%, rgba(139,92,246,0.45), transparent 55%), radial-gradient(circle at 100% 100%, rgba(59,130,246,0.4), transparent 55%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#94A3B8" }}>
          KAPIL<span style={{ color: "#8B5CF6" }}>.DEV</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 4, color: "#38BDF8" }}>
            REACT NATIVE DEVELOPER · FRONTEND ENGINEER
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, marginTop: 20, letterSpacing: -2 }}>
            Kapil Jadhav
          </div>
          <div style={{ fontSize: 32, color: "#94A3B8", marginTop: 20, maxWidth: 900 }}>
            Scalable mobile apps and high-performance digital experiences with React Native and
            TypeScript.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["React Native", "TypeScript", "Next.js", "WebSockets", "Fintech"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(148,163,184,0.3)",
                fontSize: 22,
                color: "#F8FAFC",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
