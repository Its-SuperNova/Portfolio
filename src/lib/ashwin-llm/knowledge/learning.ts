import { ownerSource, source, verified } from "./helpers";
import type { LearningRecord } from "./schema/learning";

const journeyFile = source("journey.ts", "src/app/about/data/journey.ts");

export const learning: LearningRecord[] = [
  {
    id: "cse-degree",
    title: "B.E. Computer Science and Engineering",
    summary: verified(
      "Completed in 2026 at KIT — Kalaignar Karunanidhi Institute of Technology.",
      [ownerSource],
    ),
    year: "2026",
    visibility: "public",
    sources: [ownerSource],
  },
  {
    id: "uiux-exploration",
    title: "UI/UX and frontend exploration",
    summary: verified(
      "Started exploring interface design, Figma, frontend development and visual storytelling.",
      [journeyFile],
    ),
    year: "2024",
    visibility: "public",
    sources: [journeyFile],
  },
];
