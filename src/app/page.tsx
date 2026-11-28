import { ProjectCard } from "@/components/ProjectCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getFeaturedProjects } from "@/lib/projects";
import { SITE } from "@/data/site";

const SECTION = "mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8";
const H2 = "text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl";

const SPEC_ROWS = [
  { label: "Studying", value: "B.S. Metallurgy & Materials Eng." },
  { label: "Based in", value: "PIEAS, Islamabad" },
  { label: "Focus", value: "Materials · Code · Electronics" },
  { label: "Aiming for", value: "Process / fab engineering" },
] as const;

const FOCUS_TRACKS = [
  {
    title: "Semiconductor materials & devices",
    description: "How semiconductor materials behave inside real devices.",
    icon: (
      <>
        <rect width="16" height="16" x="4" y="4" rx="2" />
        <rect width="6" height="6" x="9" y="9" rx="1" />
        <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
      </>
    ),
  },
  {
    title: "Fab processes & characterization",
    description: "Thin films, photolithography, microfabrication, and how they are measured.",
    icon: (
      <>
        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
        <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
        <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
      </>
    ),
  },
  {
    title: "Computational materials & ML",
    description: "Using code and machine learning to make sense of materials and process data.",
    icon: (
      <>
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path d="m19 9-5 5-4-4-3 3" />
      </>
    ),
  },
  {
    title: "Arduino & ESP hardware",
    description: "Small builds to understand electronics by breaking and fixing things.",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M11 9h4a2 2 0 0 0 2-2V3" />
        <circle cx="9" cy="9" r="2" />
        <path d="M7 21v-4a2 2 0 0 1 2-2h4" />
        <circle cx="15" cy="15" r="2" />
      </>
    ),
  },
  {
    title: "CLI & web building",
    description: "Building websites with AI coding agents from the command line.",
    icon: (
      <>
        <path d="m4 17 6-6-6-6" />
        <path d="M12 19h8" />
      </>
    ),
  },
] as const;

export default async function HomePage() {
  const featuredProjects = await getFeaturedProjects();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div aria-hidden="true" className="wafer-grid pointer-events-none absolute inset-0" />
        <div
          className={`${SECTION} relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_320px] lg:items-end`}
        >
          <div>
            <p className="font-mono text-xs font-medium text-muted sm:text-[13px]">
              Metallurgy &amp; Materials Eng. · PIEAS, Islamabad
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-[-0.025em] text-foreground sm:text-5xl lg:text-6xl">
              {SITE.name}
            </h1>
            <p className="mt-4 max-w-2xl font-heading text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Learning how chips are made, where materials, code, and electronics meet.
            </p>
            <p className="mt-5 max-w-[60ch] text-base text-muted sm:text-[17px]">
              I&apos;m a materials engineering undergrad hooked on semiconductor manufacturing,
              learning by building small projects across fab processes, machine learning, and
              hardware. After my degree, I want to start my career in a semiconductor fab, in
              process, materials, or fabrication engineering.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/work">View projects</ButtonLink>
              <ButtonLink href="/about" variant="secondary">
                About me
              </ButtonLink>
            </div>
          </div>

          <dl className="rounded-[6px] border border-border bg-surface/90 font-mono text-xs">
            {SPEC_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-b border-border px-4 py-3 last:border-b-0"
              >
                <dt className="text-muted">{row.label}</dt>
                <dd className="text-right text-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What I'm learning & building */}
      <section aria-labelledby="focus-heading" className={`${SECTION} py-16 sm:py-24`}>
        <h2 id="focus-heading" className={H2}>
          What I&apos;m learning &amp; building
        </h2>
        <p className="mt-3 max-w-[60ch] text-muted">
          Five tracks I&apos;m working through at the same time, each feeding the others.
        </p>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[6px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS_TRACKS.map((track) => (
            <li key={track.title} className="bg-surface p-6">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-accent"
              >
                {track.icon}
              </svg>
              <h3 className="mt-4 text-base font-semibold text-foreground">{track.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{track.description}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-4 bg-surface-subtle p-6">
            <p className="font-mono text-xs text-muted">Where it leads</p>
            <p className="font-heading text-lg font-medium leading-snug text-foreground">
              A career in a semiconductor fab: process, materials, or fabrication engineering.
            </p>
          </li>
        </ul>
      </section>

      {/* Selected work */}
      <section aria-labelledby="work-heading" className="border-y border-border bg-surface">
        <div className={`${SECTION} py-16 sm:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="work-heading" className={H2}>
                Selected work
              </h2>
              <p className="mt-3 max-w-[60ch] text-muted">
                A few things I&apos;ve built while learning.
              </p>
            </div>
            <ButtonLink href="/work" variant="ghost">
              All projects
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About snapshot */}
      <section aria-labelledby="about-heading" className={`${SECTION} py-16 sm:py-24`}>
        <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-16">
          <h2 id="about-heading" className={H2}>
            How I learn
          </h2>
          <div className="max-w-[68ch]">
            <p className="text-lg text-foreground sm:text-xl">
              I&apos;m not an expert in any of this yet, and I&apos;m fine with that. I learn best
              by building something, getting it wrong, and figuring out why.
            </p>
            <div className="mt-6">
              <ButtonLink href="/about" variant="ghost">
                More about me
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section aria-labelledby="contact-heading" className={`${SECTION} pb-16 sm:pb-24`}>
        <div className="relative overflow-hidden rounded-[6px] border border-border bg-surface px-6 py-10 sm:px-10 sm:py-14">
          <div aria-hidden="true" className="wafer-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative max-w-2xl">
            <h2 id="contact-heading" className={H2}>
              Let&apos;s talk
            </h2>
            <p className="mt-3 text-muted">
              Happy to chat about semiconductors, hardware projects, or entry-level fab and process
              engineering roles.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Get in touch</ButtonLink>
              <ButtonLink href={`mailto:${SITE.email}`} variant="secondary">
                {SITE.email}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
