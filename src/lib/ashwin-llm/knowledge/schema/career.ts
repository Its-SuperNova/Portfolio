import type { SourceRef, Visibility } from "./common";

export interface CareerMilestone {
  id: string;
  year: string;
  category: string;
  title: string;
  description: string;
  relatedExperienceIds?: string[];
  relatedProjectIds?: string[];
  visibility: Visibility;
  sources: SourceRef[];
}
