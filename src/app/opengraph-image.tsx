import { ImageResponse } from "next/og";

/**
 * Default Open Graph image (1200x630) for Inquisatile.
 * Brand style: "I" on Deep Charcoal with Warm Ivory text.
 * Uses Next.js built-in image generation.
 */

export const runtime = "edge";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#1a1a2e", // Deep Charcoal
          fontFamily: "system-ui, sans-serif",
          color: "#fdfbf7", // Warm Ivory
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 120,
              height: 120,
              borderRadius: 24,
              backgroundColor: "#fdfbf7",
            }}
          >
            <span
              style={{
                fontSize: 72,
                fontWeight: 800,
                color: "#1a1a2e",
                fontFamily: "system-ui, sans-serif",
                lineHeight: 1,
              }}
            >
              I
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <h1
              style={{
                margin: 0,
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                textAlign: "center",
                maxWidth: "90%",
              }}
            >
              Inquisatile
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: 24,
                fontWeight: 400,
                opacity: 0.85,
                textAlign: "center",
                maxWidth: "80%",
              }}
            >
              Find something worth exploring.
            </p>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}