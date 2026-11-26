import type { ReactNode } from "react";
import { isTodo } from "@/lib/content";

/** Renders text from data/site.ts. TODO values show as a dashed placeholder. */
export function Text({ children }: { children: string }) {
  return isTodo(children) ? <span className="todo">{children}</span> : <>{children}</>;
}

type SmartLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** What to call the missing URL in the placeholder, e.g. "GitHub URL". */
  todoLabel: string;
  external?: boolean;
  ariaLabel?: string;
  /** Leans toward the cursor (see MotionRoot). */
  magnetic?: boolean;
};

/** A link that renders as a TODO placeholder until its URL is filled in. */
export function SmartLink({ href, children, className, todoLabel, external, ariaLabel, magnetic }: SmartLinkProps) {
  if (isTodo(href)) {
    return <span className="todo">TODO: {todoLabel}</span>;
  }

  const newTab = " (opens in a new tab)";

  return (
    <a
      href={href}
      className={className}
      // An aria-label replaces the link's text, so it has to carry the new-tab hint itself.
      aria-label={ariaLabel && (external ? ariaLabel + newTab : ariaLabel)}
      data-magnetic={magnetic || undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && !ariaLabel && <span className="sr-only">{newTab}</span>}
    </a>
  );
}
