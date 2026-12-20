import type { SourceRef, Visibility } from "./common";

export type MediaType = "image" | "illustration" | "screenshot" | "video" | "slide";

export interface MediaRecord {
  id: string;
  src: string;
  type: MediaType;
  alt?: string;
  caption?: string;
  projectIds: string[];
  experienceIds?: string[];
  order: number;
  visibility: Visibility;
  sources: SourceRef[];
}
