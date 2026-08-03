import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 80,
          background: "linear-gradient(135deg, #123a58 0%, #0d2c44 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#e8871a",
              display: "flex",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 800, color: "white", letterSpacing: -1 }}>
              {siteConfig.shortName}
            </span>
            <span style={{ fontSize: 22, color: "#d9e9f4" }}>Roof Cleaning &amp; Power Washing</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 52, fontWeight: 800, color: "white", lineHeight: 1.15, maxWidth: 900 }}>
            Low Pressure and Damage Free!
          </span>
          <span style={{ fontSize: 26, color: "#d9e9f4", marginTop: 20, maxWidth: 850 }}>
            Serving Katy &amp; the greater Houston metro since {siteConfig.foundedYear}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              padding: "12px 24px",
              borderRadius: 12,
              background: "#e8871a",
              color: "white",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {siteConfig.phone.display}
          </div>
          <span style={{ fontSize: 22, color: "#d9e9f4" }}>Free Onsite Estimates</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
