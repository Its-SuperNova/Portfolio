import type { Fact, Visibility } from "./common";

export interface FaqRecord {
  id: string;
  question: string;
  answer: Fact<string>;
  audience: ("recruiter" | "client" | "developer" | "general")[];
  visibility: Visibility;
}
