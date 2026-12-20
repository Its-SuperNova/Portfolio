import type { DateValue, Fact, LinkRef, Visibility } from "./common";

export type EmploymentType =
  | "internship"
  | "full-time"
  | "part-time"
  | "contract"
  | "freelance"
  | "leadership"
  | "unknown";

export interface ExperienceRecord {
  id: string;
  company: Fact<string>;
  designation: Fact<string>;
  employmentType: Fact<EmploymentType>;
  workMode: Fact<string>;
  start: Fact<DateValue>;
  end: Fact<DateValue>;
  location: Fact<string>;
  summary: Fact<string>;
  responsibilities: Fact<string[]>;
  technologies: Fact<string[]>;
  achievements: Fact<string[]>;
  projectIds: string[];
  mediaIds: string[];
  links: LinkRef[];
  visibility: Visibility;
}
