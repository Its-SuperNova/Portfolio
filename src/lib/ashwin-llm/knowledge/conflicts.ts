import { ownerSource, source } from "./helpers";
import type { ConflictRecord } from "./schema/common";

export const conflicts: ConflictRecord[] = [
  {
    id: "duchess-year",
    topic: "Duchess Pastry project year",
    claims: [
      {
        statement: "projects.ts lists year 2023.",
        sources: [source("projects.ts", "src/app/works/data/projects.ts")],
      },
      {
        statement: "Duchess case-study media filenames include 2026 dates. This is a flag, not a confirmed year.",
        sources: [source("duchess-pastry.ts", "src/app/works/data/duchess-pastry.ts")],
      },
      {
        statement: "Freelance practice is confirmed to start in June 2024. Duchess engagement dates are not confirmed.",
        sources: [ownerSource],
      },
    ],
    resolution: "unresolved",
  },
  {
    id: "duchess-scope",
    topic: "Duchess Pastry project scope",
    claims: [
      {
        statement: "projects.ts describes a frontend bakery catalogue website.",
        sources: [source("projects.ts", "src/app/works/data/projects.ts")],
      },
      {
        statement:
          "duchess-pastry.ts describes a full-stack e-commerce platform with a customer storefront and admin portal.",
        sources: [source("duchess-pastry.ts", "src/app/works/data/duchess-pastry.ts")],
      },
    ],
    resolution: "unresolved",
  },
  {
    id: "duchess-stack",
    topic: "Duchess Pastry technology stack",
    claims: [
      {
        statement: "projects.ts lists Next.js, React, TypeScript and TailwindCSS.",
        sources: [source("projects.ts", "src/app/works/data/projects.ts")],
      },
      {
        statement:
          "duchess-pastry.ts lists a broader full-stack set including Node.js, PostgreSQL, Supabase, Redis, Auth.js, Razorpay and related tools.",
        sources: [source("duchess-pastry.ts", "src/app/works/data/duchess-pastry.ts")],
      },
    ],
    resolution: "unresolved",
  },
  {
    id: "learnlogicify-company-name",
    topic: "LearnLogicify company name",
    claims: [
      {
        statement: "Owner confirmation: LearnLogicify Technologies LLP.",
        sources: [ownerSource],
      },
    ],
    resolution: "confirmed",
    confirmedValue: "LearnLogicify Technologies LLP",
  },
  {
    id: "learnlogicify-ui-copy",
    topic: "LearnLogicify role wording on website pages",
    claims: [
      {
        statement:
          "Owner confirmation: full-time Software Developer & Technical Trainer, February 2026 – December 2026, with additional marketing responsibilities.",
        sources: [ownerSource],
      },
      {
        statement: "projects.ts still describes a frontend development internship.",
        sources: [source("projects.ts", "src/app/works/data/projects.ts")],
      },
      {
        statement: "journey.ts still describes a Marketing Director role from March 2026 – Present.",
        sources: [source("journey.ts", "src/app/about/data/journey.ts")],
      },
    ],
    resolution: "unresolved",
  },
  {
    id: "chen-ai-journey",
    topic: "Chen AI title and dates on the About journey",
    claims: [
      {
        statement:
          "Owner confirmation: Software Developer & AI Engineer Intern, August 2025 – February 2026, Hybrid, Chen AI.",
        sources: [ownerSource],
      },
      {
        statement: "journey.ts currently says Software Engineer at ChenAi, September 2025 – March 2026.",
        sources: [source("journey.ts", "src/app/about/data/journey.ts")],
      },
    ],
    resolution: "unresolved",
  },
  {
    id: "recrivio-dates",
    topic: "Recrivio internship dates",
    claims: [
      {
        statement: "Owner confirmation: UI/UX Design Intern at Recrivio, February 2025 – May 2025.",
        sources: [ownerSource],
      },
    ],
    resolution: "confirmed",
    confirmedValue: "February 2025 – May 2025",
  },
  {
    id: "legacy-chatbot-identity",
    topic: "Current chatbot/About payload still uses older identity copy",
    claims: [
      {
        statement:
          "Canonical profile records graduation in 2026 from KIT and that Ashwin is not a current student or current LearnLogicify employee.",
        sources: [ownerSource],
      },
      {
        statement:
          "The live chatbot and About payload remain the legacy object, including status Student and the older internship-only experience entry.",
        sources: [source("knowledge.ts", "src/lib/ashwin-llm/knowledge/adapters/legacy-knowledge.ts")],
      },
    ],
    resolution: "unresolved",
  },
  {
    id: "carclic-ui-name",
    topic: "Carclic public website name",
    claims: [
      {
        statement: "Canonical display name is Carclic. Legacy alias is Carlic. Route remains carlic-case-study.",
        sources: [ownerSource],
      },
      {
        statement: "case-studies.ts and homeProjects.ts still display Carlic.",
        sources: [source("case-studies.ts", "src/app/works/data/case-studies.ts")],
      },
    ],
    resolution: "unresolved",
  },
];
