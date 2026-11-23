import { renderSocialImage } from "@/lib/social-image";

// Exported as out/og.png at build time. The .png path gives it the right
// content type on any static host.
export const dynamic = "force-static";

export function GET() {
  return renderSocialImage();
}
