import { ownerSource, source } from "./helpers";
import type { CareerMilestone } from "./schema/career";

const journeyFile = source("journey.ts", "src/app/about/data/journey.ts");

/**
 * Narrative milestones. Employment details live in experiences.ts.
 * About still reads journey.ts until a later UI migration.
 */
export const career: CareerMilestone[] = [
  {
    id: "2022-engineering-start",
    year: "2022",
    category: "The Beginning",
    title: "Started engineering studies",
    description:
      "Began a B.E. in Computer Science and Engineering. The 2022 start year comes from the About journey and is not independently reconfirmed.",
    visibility: "public",
    sources: [journeyFile],
  },
  {
    id: "2023-technical-foundation",
    year: "2023",
    category: "Exploration",
    title: "Building a technical foundation",
    description:
      "Started experimenting with programming, learning different technologies and developing an interest in creating digital products.",
    visibility: "public",
    sources: [journeyFile],
  },
  {
    id: "2024-design-and-freelance",
    year: "2024",
    category: "Design Meets Development",
    title: "UI/UX exploration and freelance start",
    description:
      "Started exploring interface design, Figma, frontend development and visual storytelling. Freelance work began in June 2024.",
    visibility: "public",
    sources: [journeyFile, ownerSource],
  },
  {
    id: "2025-recrivio-internship",
    year: "2025",
    category: "First Professional Experience",
    title: "UI/UX Design Intern at Recrivio",
    description: "UI/UX Design Intern at Recrivio from February 2025 to May 2025.",
    relatedExperienceIds: ["recrivio-uiux-intern"],
    visibility: "public",
    sources: [ownerSource],
  },
  {
    id: "2025-chen-ai-internship",
    year: "2025",
    category: "First Professional Experience",
    title: "Software Developer & AI Engineer Intern at Chen AI",
    description:
      "Software Developer & AI Engineer Intern at Chen AI from August 2025 to February 2026. Work mode: Hybrid.",
    relatedExperienceIds: ["chen-ai-intern"],
    visibility: "public",
    sources: [ownerSource],
  },
  {
    id: "2026-graduation-and-learnlogicify",
    year: "2026",
    category: "Graduation and employment",
    title: "Graduated and later left LearnLogicify Technologies LLP",
    description:
      "Completed the B.E. in Computer Science and Engineering in 2026 at KIT — Kalaignar Karunanidhi Institute of Technology. Worked full-time at LearnLogicify Technologies LLP as Software Developer & Technical Trainer, with additional marketing responsibilities, from February 2026 to December 2026. Also exploring Driplingua as a SaaS product, separate from the Driplingua branding project.",
    relatedExperienceIds: ["learnlogicify"],
    relatedProjectIds: ["driplingua-product", "driplingua-branding"],
    visibility: "public",
    sources: [ownerSource, journeyFile],
  },
];
