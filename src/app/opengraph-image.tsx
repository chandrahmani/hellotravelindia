import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/hello-travel-india.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", gap: 64, padding: 64, background: "#0f3d3e", color: "#faf9f6" }}>
      <div style={{ position: "relative", display: "flex", width: 560, height: 220, flexShrink: 0, overflow: "hidden", borderRadius: 24, background: "#fff" }}>
        <img src={logoSrc} width={560} height={396} style={{ position: "absolute", left: 0, top: -82 }} alt="" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 450 }}>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 5, color: "#fbbf24" }}>SRINAGAR · KASHMIR</div>
        <div style={{ marginTop: 28, fontSize: 58, lineHeight: 1.12, fontWeight: 600, fontFamily: "serif" }}>Your Kashmir story, thoughtfully planned.</div>
        <div style={{ marginTop: 24, fontSize: 24, color: "#d8e3df" }}>Private tours · Trusted local cabs</div>
      </div>
    </div>,
    size,
  );
}
