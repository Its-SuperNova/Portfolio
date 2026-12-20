import { source, verified } from "../helpers";
import type { SkillRecord } from "../schema/skill";

const legacyFile = source(
  "knowledge.ts",
  "src/lib/ashwin-llm/knowledge/adapters/legacy-knowledge.ts",
  "Historical skill lists previously stored in knowledge.ts",
);
const caseStudyFile = source("case-studies.ts", "src/app/works/data/case-studies.ts");
const brandingFile = source("branding.ts", "src/app/works/data/branding.ts");

const carclicSkills = new Set(["UI/UX design", "UX research", "Prototyping"]);

export const designSkills: SkillRecord[] = [
  ...["UI/UX design", "UX research", "Prototyping"].map((name) => {
    const relatedProjectIds = carclicSkills.has(name) ? ["carlic-case-study"] : [];
    return {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name,
      category: "design" as const,
      usedWhere: verified(["carlic-case-study"], [caseStudyFile]),
      relatedProjectIds,
      relatedExperienceIds: [],
      evidence: verified(["Listed in Carclic case-study tags."], [caseStudyFile]),
      learningStatus: verified("listed" as const, [legacyFile]),
      visibility: "public" as const,
      sources: [legacyFile, caseStudyFile],
    };
  }),
  ...["Brand Identity", "Logo Design", "Typography", "Visual Identity"].map((name) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    category: "design" as const,
    usedWhere: verified(["driplingua-branding"], [brandingFile]),
    relatedProjectIds: ["driplingua-branding"],
    relatedExperienceIds: [],
    evidence: verified(["Listed in Driplingua branding tags."], [brandingFile]),
    learningStatus: verified("listed" as const, [brandingFile]),
    visibility: "public" as const,
    sources: [brandingFile],
  })),
];
