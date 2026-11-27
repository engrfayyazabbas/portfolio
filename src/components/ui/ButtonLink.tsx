import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "border border-accent bg-accent px-5 text-accent-contrast hover:border-accent-hover hover:bg-accent-hover",
  secondary:
    "border border-border bg-surface px-5 text-foreground hover:border-border-strong hover:bg-surface-subtle",
  ghost:
    "px-1 text-accent underline-offset-4 hover:text-accent-hover hover:underline",
};

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
};

export function ButtonLink({ href, variant = "primary", children }: ButtonLinkProps) {
  const className = `inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] text-sm font-medium transition-colors duration-150 ${VARIANT_CLASSES[variant]}`;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {children}
    </a>
  );
}
