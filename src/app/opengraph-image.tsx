import { ImageResponse } from "next/og";

export const alt = "Nico Brand. I build products from problem to launch.";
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
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 85% 15%, rgba(34,211,238,0.25), transparent 55%), #070B12",
          color: "#F1F5F9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#22D3EE", fontWeight: 700 }}>
          CAL POLY SLO · FUTURE PRODUCT MANAGER
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>
          <span>I build products</span>
          <span
            style={{
              backgroundImage: "linear-gradient(90deg, #22D3EE, #A3E635)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            from problem to launch.
          </span>
        </div>
        <div style={{ marginTop: 40, fontSize: 34, color: "#94A3B8" }}>Nico Brand</div>
      </div>
    ),
    size,
  );
}
