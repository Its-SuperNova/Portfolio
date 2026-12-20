import { projects } from "@/app/works/data/projects";

import { source, verified } from "../helpers";
import { recordFromUiProject, uiProject } from "./from-ui-project";

const project = uiProject("sevvel-impex", projects);

export const sevvelImpex = recordFromUiProject(project, {
  kinds: ["software", "freelance-client"],
  engagement: verified("client", [source("projects.ts", "src/app/works/data/projects.ts")]),
  relatedFreelanceEngagementIds: ["sevvel-impex-client"],
  mediaIds: ["sevvel-impex-cover"],
});
