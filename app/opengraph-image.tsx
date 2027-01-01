import { ImageResponse } from "next/og";

export const alt = "Taqero Solutions: Automate Smarter. Grow Faster.";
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
          padding: 80,
          background: "#000",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>Taqero Solutions</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 1.05 }}>
          <div style={{ display: "flex" }}>Automate Smarter.</div>
          <div style={{ display: "flex" }}>Grow Faster.</div>
        </div>
        <div style={{ display: "flex", height: 12, width: 260, background: "#2f5bff" }} />
      </div>
    ),
    size,
  );
}
