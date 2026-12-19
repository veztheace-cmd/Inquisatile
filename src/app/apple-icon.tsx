import { ImageResponse } from "next/og";

/**
 * Apple touch icon (180x180)
 * Simple brand mark: letter "I" on Deep Charcoal with Warm Ivory.
 */

export const runtime = "edge";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#1a1a2e", // Deep Charcoal
        }}
      >
        <span
          style={{
            fontSize: 100,
            fontWeight: 800,
            color: "#fdfbf7", // Warm Ivory
            fontFamily: "system-ui, sans-serif",
            lineHeight: 1,
          }}
        >
          I
        </span>
      </div>
    ),
    {
      width: 180,
      height: 180,
    }
  );
}