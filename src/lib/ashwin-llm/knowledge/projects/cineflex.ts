import { projects } from "@/app/works/data/projects";

import { source, verified } from "../helpers";
import { recordFromUiProject, uiProject } from "./from-ui-project";

const project = uiProject("cineflex", projects);

/** Historical record. Kept internally and excluded from public chatbot knowledge. */
export const cineflex = recordFromUiProject(project, {
  kinds: ["software"],
  engagement: verified("personal", [source("projects.ts", "src/app/works/data/projects.ts")]),
  visibility: "unlisted",
  mediaIds: ["cineflex-cover", "cineflex-video"],
});
