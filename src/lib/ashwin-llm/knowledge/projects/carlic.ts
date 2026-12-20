import { caseStudies } from "@/app/works/data/case-studies";

import { ownerSource, source, unknownFact, verified, yearDate } from "../helpers";
import type { ProjectRecord } from "../schema/project";

const caseStudyFile = source("case-studies.ts", "src/app/works/data/case-studies.ts");
const study = caseStudies.find((item) => item.url === "carlic-case-study");

if (!study) {
  throw new Error("Missing UI case study: carlic-case-study");
}

export const carlic: ProjectRecord = {
  id: "carlic-case-study",
  slug: "carlic-case-study",
  displayName: verified("Carclic", [ownerSource]),
  aliases: ["Carlic"],
  kinds: ["uiux-case-study", "conceptual"],
  engagement: verified("concept", [caseStudyFile]),
  status: verified("concept", [caseStudyFile]),
  year: verified(yearDate(study.year), [caseStudyFile]),
  summary: verified(study.subtitle, [caseStudyFile]),
  purpose: unknownFact([caseStudyFile]),
  audience: unknownFact([caseStudyFile]),
  role: unknownFact([caseStudyFile]),
  responsibilities: unknownFact([caseStudyFile]),
  timelineNotes: unknownFact([caseStudyFile]),
  designProcess: unknownFact([caseStudyFile]),
  developmentProcess: unknownFact([caseStudyFile]),
  technologies: verified(study.tags, [caseStudyFile]),
  technologyRationale: unknownFact([caseStudyFile]),
  architecture: unknownFact([caseStudyFile]),
  features: [],
  challenges: [],
  lessons: unknownFact([caseStudyFile]),
  outcomes: unknownFact([caseStudyFile]),
  mediaIds: ["carlic-cover", ...(study.slideImages ?? []).map((_, index) => `carlic-slide-${index + 1}`)],
  links: [
    {
      label: "Case study",
      href: "https://ashhhh-portfolio.vercel.app/works/carlic-case-study",
      kind: "case-study",
      visibility: "public",
    },
  ],
  visibility: "public",
  sources: [caseStudyFile, ownerSource],
};
