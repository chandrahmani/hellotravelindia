import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", flexDirection: "column", justifyContent: "center", padding: 88, background: "#0f3d3e", color: "#faf9f6" }}>
      <div style={{ fontSize: 24, letterSpacing: 8, color: "#fbbf24" }}>SRINAGAR · KASHMIR</div>
      <div style={{ marginTop: 28, fontSize: 76, fontWeight: 600, fontFamily: "serif" }}>Hello Travel India</div>
      <div style={{ marginTop: 20, fontSize: 30 }}>Private journeys, warmly hosted.</div>
    </div>,
    size,
  );
}
