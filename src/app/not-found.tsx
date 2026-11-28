import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for does not exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[720px] flex-col items-start px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-[-0.025em] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-[60ch] text-lg text-muted">
        That page has moved, or it never existed. Start from the homepage or browse the work
        index.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/work" variant="secondary">
          Browse work
        </ButtonLink>
      </div>
    </div>
  );
}
