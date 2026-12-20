import type { Fact, SourceRef, Visibility } from "./common";

export interface LearningRecord {
  id: string;
  title: string;
  summary: Fact<string>;
  year?: string;
  visibility: Visibility;
  sources: SourceRef[];
}
