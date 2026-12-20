import type { DateValue, Fact, SourceRef, Visibility } from "./schema/common";

export const ownerSource: SourceRef = {
  kind: "owner-confirmation",
  path: "Stage 5 owner confirmation, 19 December 2026",
};

export function source(kind: SourceRef["kind"], path: string, note?: string): SourceRef {
  return note ? { kind, path, note } : { kind, path };
}

export function verified<T>(value: T, sources: SourceRef[], visibility: Visibility = "public"): Fact<T> {
  return { value, status: "verified", visibility, sources };
}

export function incomplete<T>(sources: SourceRef[], value?: T, visibility: Visibility = "public"): Fact<T> {
  return { value, status: "incomplete", visibility, sources };
}

export function unknownFact<T>(sources: SourceRef[] = [], visibility: Visibility = "public"): Fact<T> {
  return { status: "unknown", visibility, sources };
}

export function conflicted<T>(
  conflictId: string,
  sources: SourceRef[],
  value?: T,
  visibility: Visibility = "public",
): Fact<T> {
  return { value, status: "conflicted", visibility, sources, conflictId };
}

export function yearDate(year: string): DateValue {
  return { year, precision: "year" };
}

export function monthDate(year: string, month: string, label: string): DateValue {
  return { year, month, label, precision: "month" };
}

export function labelDate(label: string): DateValue {
  return { label, precision: "label" };
}
