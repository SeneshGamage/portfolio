import { ImageResponse } from "next/og";
export const alt = "Senesh Gamage | Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#f3f2ec", color: "#2b2f5a" }}>
        <div style={{ fontSize: 40, color: "#e2573b" }}>Hi, my name is</div>
        <div style={{ fontSize: 120, fontWeight: 800 }}>Senesh Gamage</div>
        <div style={{ fontSize: 40, marginTop: 16 }}>I build reliable cloud and web software.</div>
      </div>
    ),
    size
  );
}
