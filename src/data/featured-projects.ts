import type { ProjectSummary } from "@/components/ProjectCard";

// Temporary home-page data until P-02 loads projects from src/content/projects/*.md
// (featured: true). Entries 2 and 3 are placeholders: replace them with real projects.
export const FEATURED_PROJECTS: readonly ProjectSummary[] = [
  {
    slug: "portfolio-site",
    title: "This portfolio site",
    summary:
      "A statically generated Next.js site built from the command line with AI coding agents, with content kept as Markdown in Git.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "esp32-sensor-logger",
    title: "ESP32 sensor logger",
    summary:
      "A small ESP32 board that reads temperature and humidity and logs them over Wi-Fi, built to learn sensors and microcontrollers hands-on.",
    tags: ["ESP32", "Arduino", "C++", "Sensors"],
  },
  {
    slug: "materials-property-ml",
    title: "Predicting material properties with ML",
    summary:
      "A notebook exploring how simple machine-learning models predict material properties from composition data.",
    tags: ["Python", "scikit-learn", "Materials data"],
  },
];
