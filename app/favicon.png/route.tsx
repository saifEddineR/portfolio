import { renderMonogram } from "@/lib/monogram";

// Exported as out/favicon.png at build time.
export const dynamic = "force-static";

export function GET() {
  return renderMonogram(64, 14);
}
