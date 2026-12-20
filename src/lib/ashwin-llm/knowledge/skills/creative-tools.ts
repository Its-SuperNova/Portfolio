import { source, unknownFact, verified } from "../helpers";
import type { SkillRecord } from "../schema/skill";

const legacyFile = source(
  "knowledge.ts",
  "src/lib/ashwin-llm/knowledge/adapters/legacy-knowledge.ts",
  "Historical skill lists previously stored in knowledge.ts",
);
const caseStudyFile = source("case-studies.ts", "src/app/works/data/case-studies.ts");

export const creativeToolSkills: SkillRecord[] = [
  {
    id: "figma",
    name: "Figma",
    category: "creative-tool",
    usedWhere: verified(["carlic-case-study"], [caseStudyFile]),
    relatedProjectIds: ["carlic-case-study"],
    relatedExperienceIds: [],
    evidence: verified(["Listed in Carclic case-study tags."], [caseStudyFile]),
    learningStatus: verified("listed", [legacyFile]),
    visibility: "public",
    sources: [legacyFile, caseStudyFile],
  },
  {
    id: "adobe-creative-suite",
    name: "Adobe Creative Suite",
    category: "creative-tool",
    usedWhere: unknownFact([legacyFile]),
    relatedProjectIds: [],
    relatedExperienceIds: [],
    evidence: unknownFact([legacyFile]),
    learningStatus: verified("listed", [legacyFile]),
    visibility: "public",
    sources: [legacyFile],
  },
];
