import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { SITE } from "@/data/site"

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
}

export const OG_IMAGE_ALT = `${SITE.name} (${SITE.monogram}) — ${SITE.role}`

export async function createOgImage(): Promise<ImageResponse> {
  const iconBuffer = await readFile(join(process.cwd(), "app/icon.png"))
  const iconDataUri = `data:image/png;base64,${iconBuffer.toString("base64")}`

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#05080E",
        color: "#F4F7FA",
        padding: "48px 56px",
        fontFamily: "sans-serif",
        border: "1px solid #1B2533",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #1B2533",
          paddingBottom: "22px",
          fontSize: "18px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "9999px",
              backgroundColor: "#00D0E6",
            }}
          />
          <span style={{ color: "#9AA2AD" }}>
            {SITE.fullName} — {SITE.role}
          </span>
        </div>
        <span style={{ color: "#309BF7" }}>PORTFOLIO // 2026</span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "44px",
          flex: 1,
          padding: "28px 0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "74px",
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
          }}
        >
          <span>CHAOTIC</span>
          <span>CURIOSITY.</span>
          <span style={{ color: "#309BF7" }}>SYSTEMATIC</span>
          <span>EXECUTION.</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #1B2533",
            backgroundColor: "#0C1219",
            padding: "36px 44px",
            gap: "18px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={iconDataUri}
            alt="OTT Crocodile Monogram"
            width={148}
            height={148}
          />
          <span
            style={{
              fontSize: "14px",
              letterSpacing: "0.24em",
              color: "#9AA2AD",
              textTransform: "uppercase",
            }}
          >
            OTT // HARDWARE TO CLOUD
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #1B2533",
          paddingTop: "22px",
          fontSize: "18px",
          letterSpacing: "0.08em",
        }}
      >
        <span style={{ color: "#00D0E6" }}>
          Next.js · NestJS · GraphQL · TypeScript · AI/MCP · ESP32
        </span>
        <span style={{ color: "#9AA2AD" }}>NEW CAIRO · REMOTE</span>
      </div>
    </div>,
    {
      ...OG_IMAGE_SIZE,
    }
  )
}
