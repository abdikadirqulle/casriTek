import { ImageResponse } from "next/og"

export const runtime = "nodejs"
export const alt = "Casritek — ICT Solutions & Consultancy"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0E11",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: "#FD8435",
            }}
          />
          <div style={{ color: "#FAFAF8", fontSize: 34, fontWeight: 600 }}>
            Casritek
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div
            style={{
              color: "#FAFAF8",
              fontSize: 68,
              lineHeight: 1.1,
              maxWidth: 900,
            }}
          >
            Systems that public institutions can actually run.
          </div>
          <div style={{ color: "#8C939C", fontSize: 28 }}>
            ICT Solutions &amp; Consultancy · Kismayo, Somalia
          </div>
        </div>
      </div>
    ),
    size
  )
}
