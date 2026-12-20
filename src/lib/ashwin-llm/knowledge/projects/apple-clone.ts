import { projects } from "@/app/works/data/projects";

import { source, verified } from "../helpers";
import { recordFromUiProject, uiProject } from "./from-ui-project";

const project = uiProject("apple-clone", projects);

export const appleClone = recordFromUiProject(project, {
  kinds: ["software"],
  engagement: verified("personal", [source("projects.ts", "src/app/works/data/projects.ts")]),
  mediaIds: ["apple-clone-cover", "apple-clone-video"],
});
