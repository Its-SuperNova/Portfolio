import { source, verified } from "./helpers";
import type { AchievementRecord } from "./schema/achievement";

const projectsFile = source("projects.ts", "src/app/works/data/projects.ts");
const duchessFile = source("duchess-pastry.ts", "src/app/works/data/duchess-pastry.ts");

export const achievements: AchievementRecord[] = [
  {
    id: "learnlogicify-courses",
    title: "LearnLogicify courses frontend",
    detail: verified("Courses section with 50+ courses, filtering and dynamic routes.", [projectsFile]),
    metric: verified("50+ courses", [projectsFile]),
    relatedProjectIds: ["learnlogicify-landing-lms"],
    relatedExperienceIds: ["learnlogicify"],
    visibility: "public",
  },
  {
    id: "duchess-testimonial",
    title: "Duchess Pastry client feedback",
    detail: verified(
      "Working with Ashwin was such a wonderful experience! He understood the vision behind Duchess Pastry and transformed our ideas into a beautiful digital experience. From the design to the overall functionality, every detail was thoughtfully crafted. The entire process was smooth, communication was great, and the final website turned out even better than we expected. Truly happy to see our brand come to life online.",
      [duchessFile],
    ),
    relatedProjectIds: ["duchess-pastry"],
    visibility: "public",
  },
];
