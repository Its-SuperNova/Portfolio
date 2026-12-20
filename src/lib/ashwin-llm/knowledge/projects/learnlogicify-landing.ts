import { projects } from "@/app/works/data/projects";

import { ownerSource, source, verified } from "../helpers";
import { recordFromUiProject, uiProject } from "./from-ui-project";

const projectsFile = source("projects.ts", "src/app/works/data/projects.ts");
const project = uiProject("learnlogicify-landing-lms", projects);

export const learnLogicifyLanding = recordFromUiProject(project, {
  kinds: ["software"],
  engagement: verified("employment", [ownerSource]),
  summary: verified(
    "Company website for LearnLogicify Technologies covering Home, About, Team, Courses, Contact and more. The courses page features 50+ course cards with filtering and dynamic content rendering for each course.",
    [ownerSource, projectsFile],
  ),
  purpose: verified(
    "Build the official LearnLogicify website so visitors can explore the company, team and courses.",
    [ownerSource, projectsFile],
  ),
  role: verified(
    "Company website project associated with full-time employment at LearnLogicify Technologies LLP. This project record is not an internship or freelance engagement.",
    [ownerSource, projectsFile],
  ),
  relatedExperienceIds: ["learnlogicify"],
  mediaIds: ["learnlogicify-landing-lms-cover"],
});
