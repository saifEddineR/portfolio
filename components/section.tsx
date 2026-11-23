import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/** Page section: title in a left rail on desktop, content in the remaining 9 columns. */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="page-x">
      <div className="grid gap-8 border-t border-line py-18 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <h2 id={`${id}-title`} className="text-[1.75rem]/[1.2] font-semibold tracking-tight lg:col-span-3">
          {title}
        </h2>
        <Reveal className="min-w-0 lg:col-span-9">{children}</Reveal>
      </div>
    </section>
  );
}
