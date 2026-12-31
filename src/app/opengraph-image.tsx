import { ImageResponse } from "next/og";

export const alt = "Aryan Singh Finance Research";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f7f4ed",
          color: "#172123",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px 84px",
          width: "100%",
        }}
      >
        <div style={{ color: "#1d4d4f", fontSize: 28, fontWeight: 700, letterSpacing: "0.16em" }}>AS / FINANCE RESEARCH</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-0.04em" }}>Businesses, markets,</div>
          <div style={{ color: "#1d4d4f", fontSize: 64, fontWeight: 700, letterSpacing: "-0.04em" }}>and long-term value.</div>
          <div style={{ color: "#5d6a6d", fontSize: 27 }}>Independent research by Aryan Singh</div>
        </div>
        <div style={{ borderTop: "2px solid #d8d5cc", color: "#5d6a6d", fontSize: 22, paddingTop: 22 }}>aryan-singh-research.vercel.app</div>
      </div>
    ),
    size,
  );
}
