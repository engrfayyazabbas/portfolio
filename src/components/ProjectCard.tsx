import Link from "next/link";

export type ProjectSummary = {
  slug: string;
  title: string;
  summary: string;
  tags: readonly string[];
  image?: string;
  imageAlt?: string;
};

export function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-border bg-surface transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle/40"
    >
      <div className="relative aspect-video border-b border-border bg-surface-subtle">
        {project.image ? (
          // Static export: images are served unoptimized, so a plain <img> is the simplest fit.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.imageAlt ?? ""}
            className="h-full w-full object-cover"
          />
        ) : (
          <div aria-hidden="true" className="die-grid absolute inset-0">
            <div className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-[2px] border border-accent/40 bg-accent/10 transition-colors duration-150 group-hover:border-accent/70" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors duration-150 group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        {project.tags.length > 0 ? (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {project.tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-[4px] border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Link>
  );
}
