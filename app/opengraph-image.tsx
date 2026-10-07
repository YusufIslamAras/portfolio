import { ImageResponse } from "next/og";

export const alt = "Yusuf İslam Aras | Full-Stack Developer";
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
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #020617 0%, #0f172a 60%, #083344 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 30, color: "#22d3ee", letterSpacing: 4 }}>
          FULL-STACK DEVELOPER
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, marginTop: 20 }}>
          Yusuf İslam Aras
        </div>
        <div style={{ fontSize: 34, color: "#94a3b8", marginTop: 24 }}>
          .NET / C# · React / Next.js · SQL / Supabase
        </div>
      </div>
    ),
    size
  );
}
