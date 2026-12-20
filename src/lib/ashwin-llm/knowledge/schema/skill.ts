import type { Fact, SourceRef, Visibility } from "./common";

export type SkillCategory =
  | "language"
  | "frontend"
  | "backend"
  | "database"
  | "styling"
  | "animation"
  | "mobile"
  | "design"
  | "creative-tool"
  | "cloud"
  | "fundamentals"
  | "soft-skill";

export type LearningStatus = "using" | "learning" | "listed" | "unknown";

export interface SkillRecord {
  id: string;
  name: string;
  category: SkillCategory;
  proficiencyDescription?: Fact<string>;
  usedWhere: Fact<string[]>;
  relatedProjectIds: string[];
  relatedExperienceIds?: string[];
  evidence: Fact<string[]>;
  learningStatus: Fact<LearningStatus>;
  visibility: Visibility;
  sources: SourceRef[];
}
