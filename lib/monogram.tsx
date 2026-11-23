import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { initials } from "./content";

/** Square monogram (your initials on the accent blue), used for the favicon and Apple touch icon. */
export function renderMonogram(size: number, radius: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1b5ca8",
          color: "#ffffff",
          borderRadius: radius,
          fontSize: size * 0.44,
          fontWeight: 700,
          letterSpacing: -size * 0.02,
        }}
      >
        {initials(site.name)}
      </div>
    ),
    { width: size, height: size },
  );
}
