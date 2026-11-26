import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const socialImageSize = { width: 1200, height: 630 };

/** Shared Open Graph / Twitter card, generated at build time from data/site.ts. */
export function renderSocialImage() {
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
          background: "#f6f7f7",
          color: "#15191d",
        }}
      >
        <div style={{ width: 96, height: 10, background: "#1b5ca8" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 44, marginTop: 24 }}>{site.role}</div>
        </div>
        <div style={{ fontSize: 30, color: "#56606a" }}>
          {`${site.location.city}, ${site.location.country}. ${site.availability}.`}
        </div>
      </div>
    ),
    socialImageSize,
  );
}
