import { ImageResponse } from "next/og";

export const alt = "Pattoki Nursery Farm — Landscaping & Plant Export";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(135deg, #0E3B2E 0%, #1a5240 55%, #3E7C41 100%)",
          color: "#F8F8F5",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#D4AF37", textTransform: "uppercase" }}>
          Pattoki · Punjab · Pakistan
        </div>
        <div style={{ fontSize: 72, marginTop: 24, fontWeight: 700, lineHeight: 1.1 }}>
          Pattoki Nursery Farm
        </div>
        <div style={{ fontSize: 28, marginTop: 24, maxWidth: 800, color: "rgba(248,248,245,0.85)" }}>
          Landscaping · Plant Export · Premium Green Solutions
        </div>
      </div>
    ),
    { ...size },
  );
}
