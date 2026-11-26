import { site } from "@/data/site";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export type NavItem = { href: string; label: string };

const navItems: NavItem[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="page-x flex h-(--header-h) items-center justify-between gap-4">
        <a
          href="#top"
          translate="no"
          className="wide min-w-0 truncate text-[1.0625rem] font-semibold tracking-tight transition-colors duration-150 hover:text-accent"
        >
          {site.name}
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-md px-2 py-2 text-[0.9375rem] text-muted lg:px-3 transition-colors duration-150 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <MobileNav items={navItems} />
        </div>
      </div>
    </header>
  );
}
