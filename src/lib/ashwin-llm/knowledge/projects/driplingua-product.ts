import { incomplete, source, unknownFact } from "../helpers";
import type { ProjectRecord } from "../schema/project";

const journeyFile = source("journey.ts", "src/app/about/data/journey.ts");

export const driplinguaProduct: ProjectRecord = {
  id: "driplingua-product",
  slug: "driplingua-product",
  displayName: incomplete([journeyFile], "Driplingua"),
  kinds: ["saas"],
  engagement: incomplete([journeyFile], "personal"),
  status: incomplete([journeyFile], "in-progress"),
  year: unknownFact([journeyFile]),
  summary: incomplete(
    [journeyFile],
    "A platform combining school management workflows with course creation.",
  ),
  purpose: unknownFact([journeyFile]),
  audience: unknownFact([journeyFile]),
  role: unknownFact([journeyFile]),
  responsibilities: unknownFact([journeyFile]),
  timelineNotes: unknownFact([journeyFile]),
  designProcess: unknownFact([journeyFile]),
  developmentProcess: unknownFact([journeyFile]),
  technologies: unknownFact([journeyFile]),
  technologyRationale: unknownFact([journeyFile]),
  architecture: unknownFact([journeyFile]),
  features: [],
  challenges: [],
  lessons: unknownFact([journeyFile]),
  outcomes: unknownFact([journeyFile]),
  relatedProjectIds: ["driplingua-branding"],
  mediaIds: [],
  links: [],
  visibility: "public",
  sources: [journeyFile],
};
