import type { ReactNode } from "react";

/**
 * Page section: title in a left rail on desktop, content in the remaining 9 columns.
 * Motion is attached by MotionRoot via data attributes (title lines rise; children
 * marked data-reveal fade up).
 */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="page-x">
      <div className="grid gap-8 border-t border-line py-18 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <h2
          id={`${id}-title`}
          data-split
          className="text-[1.75rem]/[1.2] font-semibold tracking-tight lg:col-span-3"
        >
          {title}
        </h2>
        <div className="min-w-0 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}
