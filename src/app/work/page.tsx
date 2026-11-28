import { ProjectCard } from "@/components/ProjectCard";
import { createPageMetadata } from "@/lib/page-metadata";
import { getPublishedProjects } from "@/lib/projects";

export const metadata = createPageMetadata({
  title: "Work",
  description:
    "Projects by Fayyaz Abbas across semiconductor materials, machine learning, electronics, and the web.",
  path: "/work",
});

export default async function WorkPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <h1 className="text-4xl font-bold tracking-[-0.025em] sm:text-5xl">Work</h1>
      <p className="mt-4 max-w-[60ch] text-muted sm:text-[17px]">
        Small projects I&apos;ve built while learning how materials, code, and electronics fit
        together.
      </p>

      {projects.length === 0 ? (
        <p className="mt-12 rounded-[6px] border border-border bg-surface p-6 text-muted">
          Project write-ups are on the way. Check back soon.
        </p>
      ) : (
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
