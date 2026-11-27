import { SITE } from "@/data/site";

export default function HomePage() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">
      <div aria-hidden="true" className="wafer-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1120px] px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-medium text-muted">
          {SITE.shortRole}
        </p>
        <h1 className="mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {SITE.name}
        </h1>
        <p className="mt-4 max-w-[68ch] text-base text-muted sm:text-lg">
          {SITE.tagline} Layout, typography, and navigation shell are active — page sections arrive in Phase 2.
        </p>
      </div>
    </section>
  );
}
