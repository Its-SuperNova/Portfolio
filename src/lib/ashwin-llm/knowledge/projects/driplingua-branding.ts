import { brandingProjects } from "@/app/works/data/branding";

import { source, unknownFact, verified, yearDate } from "../helpers";
import type { ProjectRecord } from "../schema/project";

const brandingFile = source("branding.ts", "src/app/works/data/branding.ts");
const project = brandingProjects.find((item) => item.url === "driplingua");

if (!project) {
  throw new Error("Missing UI branding project: driplingua");
}

export const driplinguaBranding: ProjectRecord = {
  id: "driplingua-branding",
  slug: "driplingua",
  displayName: verified(project.title, [brandingFile]),
  kinds: ["branding"],
  engagement: unknownFact([brandingFile]),
  status: unknownFact([brandingFile]),
  year: verified(yearDate(project.year), [brandingFile]),
  summary: verified(project.subtitle, [brandingFile]),
  purpose: unknownFact([brandingFile]),
  audience: unknownFact([brandingFile]),
  role: unknownFact([brandingFile]),
  responsibilities: unknownFact([brandingFile]),
  timelineNotes: unknownFact([brandingFile]),
  designProcess: unknownFact([brandingFile]),
  developmentProcess: unknownFact([brandingFile]),
  technologies: verified(project.tags, [brandingFile]),
  technologyRationale: unknownFact([brandingFile]),
  architecture: unknownFact([brandingFile]),
  features: [],
  challenges: [],
  lessons: unknownFact([brandingFile]),
  outcomes: unknownFact([brandingFile]),
  relatedProjectIds: ["driplingua-product"],
  mediaIds: ["driplingua-brand-cover", ...project.slideImages.map((_, index) => `driplingua-brand-slide-${index + 1}`)],
  links: [
    {
      label: "Branding page",
      href: "https://ashhhh-portfolio.vercel.app/works/driplingua",
      kind: "case-study",
      visibility: "public",
    },
  ],
  visibility: "public",
  sources: [brandingFile],
};
