import { ImageResponse } from "next/og";
import en from "@/messages/en.json";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#B4DAFA",
        color: "#0F2350",
        padding: "90px 80px",
      }}
    >
      <svg width="1200" height="630" style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M0 530 Q600 300 1200 530 V630 H0Z" fill="#F7C8CF" />
        <path d="M0 610 Q600 415 1200 610 V630 H0Z" fill="#F7FAFF" />
        <path d="M935 162 C1150 162 1160 380 930 412 S470 430 470 555" stroke="#1B45C4" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="470" cy="555" r="15" fill="#D12F5F" />
      </svg>
      <div style={{ fontSize: 154, fontWeight: 600 }}>{en.hero.name}</div>
      <div style={{ fontSize: 44 }}>{en.meta.role}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
