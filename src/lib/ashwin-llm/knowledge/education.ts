import { incomplete, ownerSource, source, verified, yearDate } from "./helpers";
import type { EducationRecord } from "./schema/education";

const journeyFile = source("journey.ts", "src/app/about/data/journey.ts");

export const education: EducationRecord[] = [
  {
    id: "be-cse",
    program: verified("B.E.", [ownerSource]),
    field: verified("Computer Science and Engineering", [ownerSource]),
    institution: verified("KIT — Kalaignar Karunanidhi Institute of Technology", [ownerSource]),
    start: incomplete([journeyFile], yearDate("2022")),
    end: verified(yearDate("2026"), [ownerSource]),
    status: verified("completed", [ownerSource]),
    notes: verified(
      "Completed a B.E. in Computer Science and Engineering in 2026 at KIT — Kalaignar Karunanidhi Institute of Technology. Grades, CGPA, coursework and certifications are not recorded.",
      [ownerSource],
    ),
    visibility: "public",
  },
];
