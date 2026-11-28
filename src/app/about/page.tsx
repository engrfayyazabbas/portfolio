import { ButtonLink } from "@/components/ui/ButtonLink";
import { ABOUT_STORY, BACKGROUND, EDUCATION, SKILL_GROUPS } from "@/data/about";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Background, focus areas, and learning goals of Fayyaz Abbas, a materials engineering undergrad interested in semiconductor manufacturing.",
  path: "/about",
});

const PAGE = "mx-auto max-w-[720px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const H2 = "text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl";

export default function AboutPage() {
  return (
    <div className={PAGE}>
      <header>
        <h1 className="text-4xl font-bold tracking-[-0.025em] sm:text-5xl">About</h1>
        <p className="mt-4 text-lg text-muted">
          Materials, semiconductors, code, and electronics — one learning track at a time.
        </p>
      </header>

      <section aria-labelledby="story-heading" className="mt-12">
        <h2 id="story-heading" className="sr-only">
          Background
        </h2>
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
          {ABOUT_STORY.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="mt-16">
        <h2 id="skills-heading" className={H2}>
          What I work with
        </h2>
        <p className="mt-3 text-muted">
          Four overlapping areas I&apos;m building familiarity with. No percentage bars — just the
          tools and topics I actually spend time on.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <li
              key={group.title}
              className="rounded-[6px] border border-border bg-surface p-5"
            >
              <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-[4px] border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education-heading" className="mt-16">
        <h2 id="education-heading" className={H2}>
          Education &amp; hands-on background
        </h2>

        <div className="mt-8 overflow-hidden rounded-[6px] border border-border bg-surface">
          <div className="border-b border-border p-5">
            <h3 className="text-lg font-semibold text-foreground">{EDUCATION.degree}</h3>
            <p className="mt-1 font-mono text-xs text-muted">
              {EDUCATION.school} · {EDUCATION.status}
            </p>
          </div>
          <ul className="divide-y divide-border">
            {BACKGROUND.map((item) => (
              <li key={item} className="flex gap-3 px-5 py-4 text-sm leading-relaxed text-muted">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-cta-heading" className="mt-16 border-t border-border pt-10">
        <h2 id="about-cta-heading" className="text-xl font-semibold tracking-[-0.025em] text-foreground">
          Want to talk?
        </h2>
        <p className="mt-3 max-w-[60ch] text-muted">
          Happy to chat about semiconductors, hardware projects, or entry-level fab and process
          engineering roles.
        </p>
        <div className="mt-6">
          <ButtonLink href="/contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
