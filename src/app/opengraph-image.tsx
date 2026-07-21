import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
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
          padding: "80px",
          background:
            "radial-gradient(120% 120% at 0% 0%, #1e3a8a 0%, #020617 45%), radial-gradient(120% 120% at 100% 100%, #4c1d95 0%, transparent 45%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 32 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #38BDF8, #8B5CF6)",
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: -1,
            }}
          >
            ST
          </div>
          <div style={{ fontSize: 28, color: "#94A3B8" }}>saitarun.dev</div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 40,
            marginTop: 16,
            background: "linear-gradient(90deg, #38BDF8, #8B5CF6)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {siteConfig.role}
        </div>
        <div style={{ fontSize: 28, color: "#94A3B8", marginTop: 28, maxWidth: 900 }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
