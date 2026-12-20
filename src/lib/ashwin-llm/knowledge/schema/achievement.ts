import type { Fact, Visibility } from "./common";

export interface AchievementRecord {
  id: string;
  title: string;
  detail: Fact<string>;
  metric?: Fact<string>;
  relatedProjectIds?: string[];
  relatedExperienceIds?: string[];
  visibility: Visibility;
}
