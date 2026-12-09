import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import { parse as parseYaml } from "yaml";
import type { ProjectSummary } from "@/components/ProjectCard";

const PROJECTS_DIR = path.join(process.cwd(), "src", "content", "projects");
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export type Project = ProjectSummary & {
  liveUrl?: string;
  repoUrl?: string;
  projectUrl?: string;
  projectUrlLabel?: string;
  featured: boolean;
  draft: boolean;
  bodyHtml: string;
};

function requireString(value: unknown, field: string, slug: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Project "${slug}" needs a non-empty "${field}" field.`);
  }
  return value;
}

function optionalString(value: unknown, field: string, slug: string): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") {
    throw new Error(`Project "${slug}" has an invalid "${field}" field.`);
  }
  return value || undefined;
}

function readTags(value: unknown, slug: string): string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.some((tag) => typeof tag !== "string")) {
    throw new Error(`Project "${slug}" has an invalid "tags" field.`);
  }
  return value as string[];
}

function readBoolean(value: unknown, field: string, slug: string): boolean {
  if (value === undefined) return false;
  if (typeof value !== "boolean") {
    throw new Error(`Project "${slug}" has an invalid "${field}" field.`);
  }
  return value;
}

async function readProject(fileName: string): Promise<Project> {
  const slug = fileName.replace(/\.md$/, "");
  const source = await readFile(path.join(PROJECTS_DIR, fileName), "utf8");
  const match = FRONTMATTER.exec(source);

  if (!match) {
    throw new Error(`Project "${slug}" is missing frontmatter.`);
  }

  const data: unknown = parseYaml(match[1]);
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`Project "${slug}" has invalid frontmatter.`);
  }

  const frontmatter = data as Record<string, unknown>;
  const image = optionalString(frontmatter.image, "image", slug);
  const imageAlt = optionalString(frontmatter.imageAlt, "imageAlt", slug);

  if (image && !imageAlt) {
    throw new Error(`Project "${slug}" needs imageAlt when image is set.`);
  }

  return {
    slug,
    title: requireString(frontmatter.title, "title", slug),
    summary: requireString(frontmatter.summary, "summary", slug),
    tags: readTags(frontmatter.tags, slug),
    image,
    imageAlt,
    liveUrl: optionalString(frontmatter.liveUrl, "liveUrl", slug),
    repoUrl: optionalString(frontmatter.repoUrl, "repoUrl", slug),
    projectUrl: optionalString(frontmatter.projectUrl, "projectUrl", slug),
    projectUrlLabel: optionalString(frontmatter.projectUrlLabel, "projectUrlLabel", slug),
    featured: readBoolean(frontmatter.featured, "featured", slug),
    draft: readBoolean(frontmatter.draft, "draft", slug),
    bodyHtml: marked.parse(source.slice(match[0].length), { async: false }),
  };
}

export async function getAllProjects(): Promise<Project[]> {
  const entries = await readdir(PROJECTS_DIR, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();

  const projects = await Promise.all(files.map(readProject));
  return projects.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getPublishedProjects(): Promise<Project[]> {
  return (await getAllProjects()).filter((project) => !project.draft);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return (await getPublishedProjects()).filter((project) => project.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await getPublishedProjects()).find((project) => project.slug === slug);
}
