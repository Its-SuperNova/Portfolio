import type { DateValue, Fact, Visibility } from "./common";

export interface FreelancePractice {
  id: "freelance-practice";
  start: Fact<DateValue>;
  summary: Fact<string>;
  engagementIds: string[];
  visibility: Visibility;
}

export interface FreelanceEngagement {
  id: string;
  clientName: Fact<string>;
  clientContactName?: Fact<string>;
  projectIds: string[];
  engagementType: Fact<"freelance" | "client" | "unknown">;
  summary: Fact<string>;
  visibility: Visibility;
}
