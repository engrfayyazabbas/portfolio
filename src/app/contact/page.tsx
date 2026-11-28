import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/data/site";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Fayyaz Abbas about semiconductors, hardware projects, or entry-level fab and process engineering roles.",
  path: "/contact",
});

const PAGE = "mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8";

const DIRECT_CHANNELS = [
  {
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/engrfayyazabbas",
    href: SITE.links.github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/engrfayyazabbas",
    href: SITE.links.linkedin,
    external: true,
  },
] as const;

export default function ContactPage() {
  return (
    <div className={PAGE}>
      <header className="max-w-[720px]">
        <h1 className="text-4xl font-bold tracking-[-0.025em] sm:text-5xl">Contact</h1>
        <p className="mt-4 text-lg text-muted">
          Happy to talk about semiconductors, hardware projects, or entry-level fab and process
          engineering roles. Send a note or reach me directly below.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
        <section aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className="text-xl font-semibold tracking-[-0.025em] text-foreground">
            Send a message
          </h2>
          <p className="mt-2 text-sm text-muted">I&apos;ll get back to you when I can.</p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </section>

        <aside
          aria-labelledby="direct-channels-heading"
          className="h-fit rounded-[6px] border border-border bg-surface p-6"
        >
          <h2 id="direct-channels-heading" className="text-base font-semibold text-foreground">
            Direct channels
          </h2>
          <ul className="mt-5 space-y-4">
            {DIRECT_CHANNELS.map((channel) => (
              <li key={channel.label}>
                <p className="font-mono text-xs text-muted">{channel.label}</p>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className="mt-1 inline-flex min-h-11 items-center break-all text-sm font-medium text-foreground underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline"
                >
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-border pt-5 text-xs leading-relaxed text-muted">
            Based in {SITE.location}. Open to conversations about process, materials, and
            fabrication engineering.
          </p>
        </aside>
      </div>
    </div>
  );
}
