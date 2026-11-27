import Link from "next/link";
import { SITE } from "@/data/site";
import { HeaderNav } from "./HeaderNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="relative mx-auto flex h-16 max-w-[1120px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-[4px] py-1 pr-2 text-foreground transition-colors duration-150 hover:text-accent"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-5 w-5 shrink-0 text-accent"
          >
            <rect
              x="2.5"
              y="2.5"
              width="15"
              height="15"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M7 2.5v15M13 2.5v15M2.5 7h15M2.5 13h15"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            <rect x="7.5" y="7.5" width="5" height="5" fill="currentColor" fillOpacity="0.2" />
          </svg>
          <span className="font-heading text-base font-semibold tracking-tight">
            {SITE.name}
          </span>
          <span className="hidden rounded-[4px] border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[11px] font-medium text-muted sm:inline-block">
            PIEAS
          </span>
        </Link>

        <HeaderNav />
      </div>
    </header>
  );
}
