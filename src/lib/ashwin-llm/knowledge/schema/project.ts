import type { DateValue, Fact, LinkRef, SourceRef, Visibility } from "./common";

export type ProjectKind =
  | "software"
  | "fullstack"
  | "saas"
  | "freelance-client"
  | "internship"
  | "uiux-case-study"
  | "branding"
  | "conceptual";

export type ProjectStatus =
  | "live"
  | "in-progress"
  | "completed"
  | "concept"
  | "archived"
  | "unknown";

export type FeatureState = "implemented" | "planned" | "mentioned" | "unknown";

export interface FeatureRecord {
  name: string;
  description?: string;
  state: FeatureState;
  sources: SourceRef[];
}

export interface ChallengeRecord {
  problem: string;
  solution?: string;
  sources: SourceRef[];
}

export interface ProjectRecord {
  id: string;
  slug: string;
  displayName: Fact<string>;
  aliases?: string[];
  kinds: ProjectKind[];
  engagement: Fact<"personal" | "client" | "internship" | "employment" | "concept" | "unknown">;
  status: Fact<ProjectStatus>;
  year: Fact<DateValue>;
  summary: Fact<string>;
  purpose: Fact<string>;
  audience: Fact<string>;
  role: Fact<string>;
  responsibilities: Fact<string[]>;
  timelineNotes: Fact<string>;
  designProcess: Fact<string[]>;
  developmentProcess: Fact<string[]>;
  technologies: Fact<string[]>;
  technologyRationale: Fact<string>;
  architecture: Fact<string[]>;
  features: FeatureRecord[];
  challenges: ChallengeRecord[];
  lessons: Fact<{ title: string; description?: string }[]>;
  outcomes: Fact<string[]>;
  relatedExperienceIds?: string[];
  relatedFreelanceEngagementIds?: string[];
  relatedProjectIds?: string[];
  mediaIds: string[];
  links: LinkRef[];
  visibility: Visibility;
  sources: SourceRef[];
}
