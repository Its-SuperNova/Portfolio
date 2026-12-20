import { projects } from "@/app/works/data/projects";

import { source, verified } from "../helpers";
import { recordFromUiProject, uiProject } from "./from-ui-project";

const project = uiProject("quarto", projects);

/** Historical record. Kept internally and excluded from public chatbot knowledge. */
export const quarto = recordFromUiProject(project, {
  kinds: ["software"],
  engagement: verified("personal", [source("projects.ts", "src/app/works/data/projects.ts")]),
  visibility: "unlisted",
  mediaIds: ["quarto-cover"],
});
