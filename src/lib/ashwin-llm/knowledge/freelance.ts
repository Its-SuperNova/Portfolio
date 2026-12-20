import { monthDate, ownerSource, source, verified } from "./helpers";
import type { FreelanceEngagement, FreelancePractice } from "./schema/freelance";

const projectsFile = source("projects.ts", "src/app/works/data/projects.ts");
const duchessFile = source("duchess-pastry.ts", "src/app/works/data/duchess-pastry.ts");

export const freelancePractice: FreelancePractice = {
  id: "freelance-practice",
  start: verified(monthDate("2024", "06", "June 2024"), [ownerSource]),
  summary: verified("Freelance work starting June 2024. Kept separate from employment and internships.", [
    ownerSource,
  ]),
  engagementIds: ["duchess-pastry-client", "sevvel-impex-client"],
  visibility: "public",
};

export const freelanceEngagements: FreelanceEngagement[] = [
  {
    id: "duchess-pastry-client",
    clientName: verified("Duchess Pastry", [projectsFile, duchessFile]),
    clientContactName: verified("Tharani Subramanian", [duchessFile]),
    projectIds: ["duchess-pastry"],
    engagementType: verified("freelance", [projectsFile, ownerSource]),
    summary: verified("Freelance client engagement for the Duchess Pastry project.", [projectsFile, duchessFile]),
    visibility: "public",
  },
  {
    id: "sevvel-impex-client",
    clientName: verified("Sevvel Impex", [projectsFile]),
    projectIds: ["sevvel-impex"],
    engagementType: verified("freelance", [projectsFile, ownerSource]),
    summary: verified("Freelance website for Sevvel Impex, a textile export company based in Tiruppur, India.", [
      projectsFile,
    ]),
    visibility: "public",
  },
];
