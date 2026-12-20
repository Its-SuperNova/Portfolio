/**
 * Source-of-truth map for the Stage 3 migration.
 *
 * UI data files keep driving pages. Canonical knowledge modules are the source
 * for the chatbot. About still reads the legacy facade until a later UI migration.
 */
export const ownership = {
  pagesRemainOnUiFiles: [
    "src/app/works/data/projects.ts",
    "src/app/works/data/case-studies.ts",
    "src/app/works/data/branding.ts",
    "src/app/works/data/duchess-pastry.ts",
    "src/app/about/data/journey.ts",
  ],
  chatbotCurrentlyReads: "src/lib/ashwin-llm/knowledge/adapters/public-chatbot.ts → getPublicChatbotKnowledge()",
  aboutCurrentlyReads: "src/lib/ashwin-llm/knowledge.ts → adapters/legacy-knowledge.ts",
  futureCanonical: {
    profile: "src/lib/ashwin-llm/knowledge/profile.ts",
    education: "src/lib/ashwin-llm/knowledge/education.ts",
    career: "src/lib/ashwin-llm/knowledge/career.ts",
    experiences: "src/lib/ashwin-llm/knowledge/experiences.ts",
    freelance: "src/lib/ashwin-llm/knowledge/freelance.ts",
    projects: "src/lib/ashwin-llm/knowledge/projects/",
    skills: "src/lib/ashwin-llm/knowledge/skills/",
    media: "src/lib/ashwin-llm/knowledge/media.ts",
    learning: "src/lib/ashwin-llm/knowledge/learning.ts",
    achievements: "src/lib/ashwin-llm/knowledge/achievements.ts",
    faq: "src/lib/ashwin-llm/knowledge/faq.ts",
    conflicts: "src/lib/ashwin-llm/knowledge/conflicts.ts",
  },
  rules: [
    "Do not edit the same fact in both a UI file and a knowledge module without recording the source.",
    "Project modules wrap existing UI data instead of copying long page copy into a second editor.",
    "Owner-confirmed career facts live in knowledge modules even while About still shows journey.ts.",
    "Unresolved conflicts stay in conflicts.ts and must not be published as settled chatbot facts.",
    "The live chatbot payload must use only verified public canonical facts.",
  ],
} as const;
