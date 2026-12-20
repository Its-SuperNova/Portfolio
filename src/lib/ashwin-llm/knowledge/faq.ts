import { ownerSource, source, verified } from "./helpers";
import type { FaqRecord } from "./schema/faq";

const legacyFile = source(
  "knowledge.ts",
  "src/lib/ashwin-llm/knowledge/adapters/legacy-knowledge.ts",
  "Historical contact and pricing copy previously stored in knowledge.ts",
);
const caseStudyFile = source("case-studies.ts", "src/app/works/data/case-studies.ts");
const brandingFile = source("branding.ts", "src/app/works/data/branding.ts");
const projectsFile = source("projects.ts", "src/app/works/data/projects.ts");

export const faq: FaqRecord[] = [
  {
    id: "education",
    question: "What is Ashwin's educational background?",
    answer: verified(
      "B.E. in Computer Science and Engineering from KIT — Kalaignar Karunanidhi Institute of Technology, completed in 2026.",
      [ownerSource],
    ),
    audience: ["recruiter", "general"],
    visibility: "public",
  },
  {
    id: "experience",
    question: "What professional experience does he have?",
    answer: verified(
      "UI/UX Design Intern at Recrivio (February 2025 – May 2025); Software Developer & AI Engineer Intern at Chen AI (August 2025 – February 2026, Hybrid); full-time Software Developer & Technical Trainer at LearnLogicify Technologies LLP (February 2026 – December 2026), with additional marketing responsibilities. Freelance work began in June 2024.",
      [ownerSource],
    ),
    audience: ["recruiter", "general"],
    visibility: "public",
  },
  {
    id: "learnlogicify-role",
    question: "What was his role at LearnLogicify?",
    answer: verified(
      "Software Developer & Technical Trainer at LearnLogicify Technologies LLP, full-time, February 2026 – December 2026, with additional marketing responsibilities. He is no longer employed there.",
      [ownerSource],
    ),
    audience: ["recruiter", "general"],
    visibility: "public",
  },
  {
    id: "chen-ai-role",
    question: "What did he do at Chen AI?",
    answer: verified(
      "Software Developer & AI Engineer Intern at Chen AI from August 2025 to February 2026, Hybrid.",
      [ownerSource],
    ),
    audience: ["recruiter", "general"],
    visibility: "public",
  },
  {
    id: "recrivio-role",
    question: "What was his role at Recrivio?",
    answer: verified("UI/UX Design Intern at Recrivio from February 2025 to May 2025.", [ownerSource]),
    audience: ["recruiter", "general"],
    visibility: "public",
  },
  {
    id: "freelance",
    question: "Does he accept freelance work?",
    answer: verified("Yes. He is open to freelance opportunities. Freelance work began in June 2024.", [ownerSource]),
    audience: ["client", "recruiter"],
    visibility: "public",
  },
  {
    id: "full-time",
    question: "Is he open to full-time opportunities?",
    answer: verified("Yes. He is open to full-time employment opportunities.", [ownerSource]),
    audience: ["recruiter"],
    visibility: "public",
  },
  {
    id: "projects",
    question: "What projects has he worked on?",
    answer: verified(
      "Public portfolio projects include Apple Clone, LearnLogicify Landing, Duchess Pastry, Sevvel Impex, Carclic, Driplingua branding, and the separate Driplingua SaaS product record.",
      [projectsFile, caseStudyFile, brandingFile, ownerSource],
    ),
    audience: ["recruiter", "client", "developer"],
    visibility: "public",
  },
  {
    id: "carclic",
    question: "What is Carclic?",
    answer: verified(
      "Carclic is a conceptual UX case study for a taxi and food delivery mobile app. The portfolio route remains /works/carlic-case-study.",
      [ownerSource, caseStudyFile],
    ),
    audience: ["recruiter", "developer", "general"],
    visibility: "public",
  },
  {
    id: "driplingua",
    question: "What is Driplingua?",
    answer: verified(
      "Driplingua has two separate portfolio records: a 2026 branding project for brand identity, logo and visual system, and a separate SaaS product record. Branding slides are not SaaS product screenshots.",
      [brandingFile, ownerSource],
    ),
    audience: ["recruiter", "client", "general"],
    visibility: "public",
  },
  {
    id: "duchess-pastry",
    question: "What is Duchess Pastry?",
    answer: verified(
      "Duchess Pastry is a freelance client project with a public case study at /works/duchess-pastry and a live site at https://www.duchesspastry.com/. Project year, scope and technology stack are still unresolved and are not stated here.",
      [projectsFile, ownerSource],
    ),
    audience: ["client", "recruiter"],
    visibility: "public",
  },
  {
    id: "contact",
    question: "How can someone contact Ashwin?",
    answer: verified("Email its.ashwin.23@gmail.com. He usually replies within 24 hours.", [legacyFile]),
    audience: ["recruiter", "client", "general"],
    visibility: "public",
  },
  {
    id: "pricing",
    question: "What are Ashwin's rates?",
    answer: verified("Pricing is not listed. Ask by email.", [legacyFile]),
    audience: ["client"],
    visibility: "public",
  },
];
