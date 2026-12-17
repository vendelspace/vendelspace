import { ImageResponse } from "next/og";
import { DELIVERY, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — Your own AI agent. On your own server.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#070707", color: "#f5f5f5" }}>
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 4 }}>{SITE_NAME.toUpperCase()}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 1.1 }}>
          <span>Your own AI agent.</span>
          <span style={{ color: "#8f8f8f" }}>On your own server.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#8f8f8f" }}>
          {`Ready in ${DELIVERY} · Full root access · Telegram`}
        </div>
      </div>
    ),
    size,
  );
}
