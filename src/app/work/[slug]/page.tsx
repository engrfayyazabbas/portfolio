import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { createPageMetadata } from "@/lib/page-metadata";
import { getProjectBySlug, getPublishedProjects } from "@/lib/projects";

// Static export: only slugs returned by generateStaticParams exist.
export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found", robots: { index: false, follow: false } };
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-[720px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <ButtonLink href="/work" variant="ghost">
        Back to work
      </ButtonLink>

      <header className="mt-8">
        <h1 className="text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-muted">{project.summary}</p>

        {project.tags.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-[4px] border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {project.liveUrl || project.repoUrl || project.projectUrl ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <ButtonLink href={project.liveUrl} variant="secondary">
                Live demo
              </ButtonLink>
            ) : null}
            {project.repoUrl ? (
              <ButtonLink href={project.repoUrl} variant="secondary">
                GitHub repo
              </ButtonLink>
            ) : null}
            {project.projectUrl ? (
              <ButtonLink href={project.projectUrl} variant="secondary">
                {project.projectUrlLabel ?? "Project page"}
              </ButtonLink>
            ) : null}
          </div>
        ) : null}
      </header>

      {project.image ? (
        <div className="mt-8 aspect-video overflow-hidden rounded-[6px] border border-border bg-surface-subtle">
          {/* Static export: images are served unoptimized, so a plain <img> is the simplest fit. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.imageAlt ?? ""}
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      <div
        className="prose-body mt-10 border-t border-border pt-8"
        dangerouslySetInnerHTML={{ __html: project.bodyHtml }}
      />
    </article>
  );
}
