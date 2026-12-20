import { projects } from "@/app/works/data/projects";

import { conflicted, source, verified } from "../helpers";
import { recordFromUiProject, uiProject } from "./from-ui-project";

const projectsFile = source("projects.ts", "src/app/works/data/projects.ts");
const duchessFile = source("duchess-pastry.ts", "src/app/works/data/duchess-pastry.ts");
const project = uiProject("duchess-pastry", projects);

export const duchessPastry = recordFromUiProject(project, {
  kinds: ["freelance-client"],
  engagement: verified("client", [projectsFile, duchessFile]),
  year: conflicted("duchess-year", [projectsFile, duchessFile]),
  summary: conflicted("duchess-scope", [projectsFile, duchessFile]),
  purpose: conflicted("duchess-scope", [projectsFile, duchessFile]),
  role: conflicted("duchess-scope", [projectsFile, duchessFile]),
  designProcess: conflicted("duchess-scope", [projectsFile, duchessFile]),
  technologies: conflicted("duchess-stack", [projectsFile, duchessFile]),
  architecture: conflicted("duchess-scope", [projectsFile, duchessFile]),
  features: [],
  challenges: [],
  lessons: conflicted("duchess-scope", [projectsFile, duchessFile]),
  relatedFreelanceEngagementIds: ["duchess-pastry-client"],
  mediaIds: [
    "duchess-pastry-cover",
    "duchess-pastry-banner",
    "duchess-pastry-review",
    "duchess-pastry-storefront",
    "duchess-pastry-gallery-1",
    "duchess-pastry-gallery-2",
    "duchess-pastry-gallery-3",
    "duchess-pastry-gallery-4",
    "duchess-pastry-gallery-5",
    "duchess-pastry-gallery-6",
    "duchess-pastry-gallery-7",
    "duchess-pastry-gallery-8",
  ],
  sources: [projectsFile, duchessFile],
});
