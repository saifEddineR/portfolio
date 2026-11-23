import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="page-x">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-10 text-sm text-muted">
        <p>© {site.name}</p>
        <a href="#top" className="link">
          Back to top
        </a>
      </div>
    </footer>
  );
}
