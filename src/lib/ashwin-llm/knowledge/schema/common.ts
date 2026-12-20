export type Visibility = "public" | "unlisted" | "private";

export type FactStatus = "verified" | "incomplete" | "unknown" | "conflicted";

export type SourceKind =
  | "knowledge.ts"
  | "journey.ts"
  | "projects.ts"
  | "case-studies.ts"
  | "duchess-pastry.ts"
  | "branding.ts"
  | "about-page"
  | "footer"
  | "contact-page"
  | "owner-confirmation";

export interface SourceRef {
  kind: SourceKind;
  path: string;
  note?: string;
}

export interface Fact<T> {
  value?: T;
  status: FactStatus;
  visibility: Visibility;
  sources: SourceRef[];
  conflictId?: string;
}

export interface DateValue {
  year?: string;
  month?: string;
  day?: string;
  label?: string;
  precision: "year" | "month" | "day" | "label" | "unknown";
}

export interface LinkRef {
  label: string;
  href: string;
  kind: "live" | "github" | "case-study" | "portfolio" | "social" | "other";
  visibility: Visibility;
}

export interface ConflictRecord {
  id: string;
  topic: string;
  claims: { statement: string; sources: SourceRef[] }[];
  resolution: "unresolved" | "confirmed";
  confirmedValue?: string;
}
