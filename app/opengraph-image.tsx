import { ImageResponse } from "next/og";

export const alt =
  "Zorvidia — Build Authority. Win Google. Off-Page SEO & Link Building Agency";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#ffffff",
          background:
            "radial-gradient(circle at 85% 15%, rgba(139, 92, 246, 0.55), transparent 38%), linear-gradient(135deg, #050505 0%, #111827 55%, #1e1b4b 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: "0.18em",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 58,
              height: 58,
              borderRadius: 16,
              background: "#8b5cf6",
              fontSize: 34,
              letterSpacing: 0,
            }}
          >
            Z
          </div>
          ZORVIDIA
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              lineHeight: 1.05,
              fontWeight: 800,
              letterSpacing: "-0.035em",
            }}
          >
            Build Authority.
            <br />
            Win Google.
          </div>
          <div style={{ fontSize: 31, color: "#d4d4d8" }}>
            Off-Page SEO &amp; Link Building Agency
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#c4b5fd",
          }}
        >
          <span>Guest Posting · Niche Edits · Digital PR</span>
          <span>zorvidia.net</span>
        </div>
      </div>
    ),
    size,
  );
}
