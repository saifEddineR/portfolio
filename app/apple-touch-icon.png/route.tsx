import { renderMonogram } from "@/lib/monogram";

// Exported as out/apple-touch-icon.png at build time. iOS rounds the corners itself.
export const dynamic = "force-static";

export function GET() {
  return renderMonogram(180, 0);
}
