import { source, unknownFact, verified } from "../helpers";
import type { SkillRecord } from "../schema/skill";

const legacyFile = source(
  "knowledge.ts",
  "src/lib/ashwin-llm/knowledge/adapters/legacy-knowledge.ts",
  "Historical skill lists previously stored in knowledge.ts",
);
const projectsFile = source("projects.ts", "src/app/works/data/projects.ts");

const projectEvidence: Record<string, string[]> = {
  HTML: [],
  JavaScript: [],
  TypeScript: ["apple-clone"],
  React: ["apple-clone", "learnlogicify-landing-lms"],
  Redux: [],
  "Next.js": ["apple-clone", "learnlogicify-landing-lms"],
  CSS: [],
  "Tailwind CSS": ["apple-clone", "learnlogicify-landing-lms"],
  Sass: [],
  Bootstrap: [],
  "Material UI": [],
  "Framer Motion": ["apple-clone", "learnlogicify-landing-lms"],
  GSAP: ["learnlogicify-landing-lms"],
  Lottie: [],
  "Lenis (smooth scroll)": ["learnlogicify-landing-lms"],
  "Node.js": [],
  Express: [],
  Django: [],
  "Ruby on Rails": [],
  MySQL: [],
  PostgreSQL: [],
  MongoDB: [],
  Firebase: [],
  "React Native": [],
  C: [],
  "C++": [],
  Python: [],
  Git: [],
  GitHub: [],
  GitLab: [],
  Docker: [],
  AWS: [],
  Azure: [],
  Vercel: [],
  "Data structures & algorithms": [],
  OOP: [],
  "Operating systems": [],
  "Computer networks": [],
  "System design": [],
  Communication: [],
  Leadership: [],
  "Problem solving": [],
  "Time management": [],
};

const listed = (name: string, category: SkillRecord["category"]): SkillRecord => {
  const relatedProjectIds = projectEvidence[name] ?? [];
  return {
    id: name
      .toLowerCase()
      .replace(/\+\+/g, "-plus-plus")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
    name,
    category,
    usedWhere: relatedProjectIds.length
      ? verified(relatedProjectIds, [projectsFile])
      : unknownFact([legacyFile]),
    relatedProjectIds,
    relatedExperienceIds: [],
    evidence: relatedProjectIds.length
      ? verified(
          relatedProjectIds.map((projectId) => `Listed in ${projectId} project technologies or tags.`),
          [projectsFile],
        )
      : unknownFact([legacyFile]),
    learningStatus: verified("listed", [legacyFile]),
    visibility: "public",
    sources: relatedProjectIds.length ? [legacyFile, projectsFile] : [legacyFile],
  };
};

export const engineeringSkills: SkillRecord[] = [
  ...["HTML", "JavaScript", "TypeScript", "React", "Redux", "Next.js"].map((name) => listed(name, "frontend")),
  ...["CSS", "Tailwind CSS", "Sass", "Bootstrap", "Material UI"].map((name) => listed(name, "styling")),
  ...["Framer Motion", "GSAP", "Lottie", "Lenis (smooth scroll)"].map((name) => listed(name, "animation")),
  ...["Node.js", "Express", "Django", "Ruby on Rails"].map((name) => listed(name, "backend")),
  ...["MySQL", "PostgreSQL", "MongoDB", "Firebase"].map((name) => listed(name, "database")),
  ...["React Native"].map((name) => listed(name, "mobile")),
  ...["C", "C++", "Python"].map((name) => listed(name, "language")),
  ...["Git", "GitHub", "GitLab", "Docker", "AWS", "Azure", "Vercel"].map((name) => listed(name, "cloud")),
  ...["Data structures & algorithms", "OOP", "Operating systems", "Computer networks", "System design"].map(
    (name) => listed(name, "fundamentals"),
  ),
  ...["Communication", "Leadership", "Problem solving", "Time management"].map((name) => listed(name, "soft-skill")),
];
