export const ABOUT_STORY = [
  "I'm a metallurgy and materials engineering undergrad at PIEAS, Islamabad. Somewhere along the way I got hooked on semiconductor manufacturing — especially how materials behave inside real devices.",
  "Most of what I'm learning sits where materials, code, and electronics meet. I learn best by building something small, getting it wrong, and figuring out why it didn't work.",
  "I'm not an expert in any of this yet, and I'm fine with that. After my degree, I want to start my career in a semiconductor fab, ideally in process, materials, or fabrication engineering.",
] as const;

export const SKILL_GROUPS = [
  {
    title: "Semiconductors & fab",
    items: [
      "Semiconductor materials",
      "Thin films & deposition",
      "Photolithography basics",
      "Characterization fundamentals",
    ],
  },
  {
    title: "Computational & ML",
    items: ["Python", "scikit-learn", "Materials data", "Notebook workflows"],
  },
  {
    title: "Electronics & embedded",
    items: ["Arduino", "ESP32", "Sensors", "Serial debugging"],
  },
  {
    title: "Web & tooling",
    items: ["Next.js", "TypeScript", "Tailwind CSS", "Git & CLI"],
  },
] as const;

export const EDUCATION = {
  degree: "B.S. Metallurgy & Materials Engineering",
  school: "PIEAS, Islamabad",
  status: "Undergraduate",
} as const;

export const BACKGROUND = [
  "Studying semiconductor materials and how they behave inside devices.",
  "Learning how fabs make things: thin films, photolithography, microfabrication, and characterization.",
  "Building small Arduino and ESP projects to understand electronics by breaking and fixing things.",
  "Using code and machine learning to make sense of materials and process data.",
] as const;
