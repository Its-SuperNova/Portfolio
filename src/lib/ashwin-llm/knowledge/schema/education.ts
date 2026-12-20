import type { DateValue, Fact, Visibility } from "./common";

export interface EducationRecord {
  id: string;
  program: Fact<string>;
  field: Fact<string>;
  institution: Fact<string>;
  start: Fact<DateValue>;
  end: Fact<DateValue>;
  status: Fact<"in-progress" | "completed" | "unknown">;
  notes: Fact<string>;
  visibility: Visibility;
}
