const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const jiti = require("jiti")(__filename, {
  alias: {
    "@": path.join(__dirname, "..", "src"),
  },
});

const root = path.join(__dirname, "..");
const { knowledge } = jiti(path.join(root, "src/lib/ashwin-llm/knowledge.ts"));
const { canonicalKnowledge } = jiti(path.join(root, "src/lib/ashwin-llm/knowledge/index.ts"));
const { getPublicChatbotKnowledge, getPublicChatbotFacts, getPublicChatbotPromptKnowledge } = jiti(
  path.join(root, "src/lib/ashwin-llm/knowledge/adapters/public-chatbot.ts"),
);
const { getSystemInstruction } = jiti(path.join(root, "src/lib/ashwin-llm/prompt.ts"));

const expectedLegacy = {
  profileStatus: "Student — always learning and exploring new tools and ideas.",
  experienceRole: "Frontend Development Intern",
  caseStudyTitle: "Carlic",
  projectCount: 7,
  unknownEducation: "University, degree, graduation year or grades",
};

assert.equal(knowledge.profile.status, expectedLegacy.profileStatus);
assert.equal(knowledge.experience[0].role, expectedLegacy.experienceRole);
assert.equal(knowledge.caseStudies[0].title, expectedLegacy.caseStudyTitle);
assert.equal(knowledge.projects.length, expectedLegacy.projectCount);
assert.ok(knowledge.unknowns.includes(expectedLegacy.unknownEducation));
assert.equal(knowledge.projects.find((project) => project.title === "Duchess Pastry").technologies.includes("Next.js"), true);

const prompt = getSystemInstruction();
assert.match(prompt, /Software Developer & Technical Trainer/);
assert.match(prompt, /Carclic/);
assert.match(prompt, /Recrivio/);
assert.match(prompt, /Chen AI/);
assert.match(prompt, /Kalaignar Karunanidhi/);
assert.match(prompt, /third person/);
assert.doesNotMatch(prompt, /Student — always learning/);
assert.doesNotMatch(prompt, /Frontend Development Intern/);
assert.doesNotMatch(prompt, /Quarto/);
assert.doesNotMatch(prompt, /Cineflex/);
assert.doesNotMatch(prompt, /Gemini Clone/);
assert.doesNotMatch(prompt, /"status": "conflicted"/);
assert.doesNotMatch(prompt, /"visibility": "private"/);
assert.doesNotMatch(prompt, /frontend development internship/);
assert.doesNotMatch(prompt, /frontend intern at LearnLogicify/);

assert.equal(canonicalKnowledge.profile.status.value.includes("Not a current student"), true);
assert.equal(canonicalKnowledge.profile.status.value.includes("Not currently employed at LearnLogicify"), true);
assert.match(canonicalKnowledge.profile.availability.value, /freelance/i);
assert.match(canonicalKnowledge.profile.availability.value, /full-time/i);
assert.equal(canonicalKnowledge.education[0].institution.value, "KIT — Kalaignar Karunanidhi Institute of Technology");
assert.equal(canonicalKnowledge.education[0].end.value.year, "2026");
assert.equal(canonicalKnowledge.education[0].status.value, "completed");

const learnLogicify = canonicalKnowledge.experiences.find((item) => item.id === "learnlogicify");
assert.equal(learnLogicify.company.value, "LearnLogicify Technologies LLP");
assert.equal(learnLogicify.designation.value, "Software Developer & Technical Trainer");
assert.equal(learnLogicify.employmentType.value, "full-time");
assert.equal(learnLogicify.start.value.label, "February 2026");
assert.equal(learnLogicify.end.value.label, "December 2026");
assert.notEqual(learnLogicify.employmentType.value, "internship");
assert.notEqual(learnLogicify.employmentType.value, "freelance");
assert.equal(learnLogicify.technologies.status, "unknown");

const chenAi = canonicalKnowledge.experiences.find((item) => item.id === "chen-ai-intern");
assert.equal(chenAi.designation.value, "Software Developer & AI Engineer Intern");
assert.equal(chenAi.start.value.label, "August 2025");
assert.equal(chenAi.end.value.label, "February 2026");
assert.equal(chenAi.workMode.value, "Hybrid");
assert.equal(chenAi.employmentType.value, "internship");

const recrivio = canonicalKnowledge.experiences.find((item) => item.id === "recrivio-uiux-intern");
assert.equal(recrivio.designation.value, "UI/UX Design Intern");
assert.equal(recrivio.start.value.label, "February 2025");
assert.equal(recrivio.end.value.label, "May 2025");
assert.equal(recrivio.employmentType.value, "internship");
assert.equal(recrivio.responsibilities.status, "unknown");

assert.equal(canonicalKnowledge.freelancePractice.start.value.label, "June 2024");
assert.deepEqual(
  canonicalKnowledge.freelanceEngagements.map((item) => item.projectIds[0]).sort(),
  ["duchess-pastry", "sevvel-impex"],
);

const carclic = canonicalKnowledge.projects.find((item) => item.id === "carlic-case-study");
assert.equal(carclic.displayName.value, "Carclic");
assert.deepEqual(carclic.aliases, ["Carlic"]);
assert.equal(carclic.slug, "carlic-case-study");
assert.equal(carclic.links[0].href, "https://ashhhh-portfolio.vercel.app/works/carlic-case-study");

const duchess = canonicalKnowledge.projects.find((item) => item.id === "duchess-pastry");
assert.equal(duchess.year.status, "conflicted");
assert.equal(duchess.summary.status, "conflicted");
assert.equal(duchess.technologies.status, "conflicted");
assert.equal(duchess.year.value, undefined);
assert.equal(duchess.summary.value, undefined);
assert.equal(duchess.technologies.value, undefined);
assert.equal(duchess.kinds.includes("fullstack"), false);

const learnLogicifyProject = canonicalKnowledge.projects.find((item) => item.id === "learnlogicify-landing-lms");
assert.equal(learnLogicifyProject.kinds.includes("internship"), false);
assert.equal(learnLogicifyProject.engagement.value, "employment");
assert.equal(learnLogicifyProject.links.some((link) => /private/i.test(link.href)), false);

assert.equal(canonicalKnowledge.projects.find((item) => item.id === "quarto").visibility, "unlisted");
assert.equal(canonicalKnowledge.projects.find((item) => item.id === "cineflex").visibility, "unlisted");
assert.equal(canonicalKnowledge.projects.find((item) => item.id === "gemini-clone").visibility, "unlisted");
assert.equal(canonicalKnowledge.projects.find((item) => item.id === "apple-clone").visibility, "public");
assert.equal(canonicalKnowledge.projects.find((item) => item.id === "driplingua-branding").kinds.includes("branding"), true);
assert.equal(canonicalKnowledge.projects.find((item) => item.id === "driplingua-product").kinds.includes("saas"), true);
assert.deepEqual(canonicalKnowledge.projects.find((item) => item.id === "driplingua-product").mediaIds, []);

const publicKnowledge = getPublicChatbotKnowledge();
const publicFacts = getPublicChatbotFacts();
assert.equal(publicFacts.every((fact) => fact.visibility === "public" && fact.status === "verified" && fact.value !== undefined), true);
assert.equal(publicFacts.some((fact) => fact.status === "conflicted" || fact.status === "unknown" || fact.status === "incomplete"), false);
assert.equal(JSON.stringify(publicKnowledge).includes('"status":"conflicted"'), false);
assert.equal(JSON.stringify(publicKnowledge).includes('"visibility":"private"'), false);

const publicProjectIds = publicKnowledge.projects.map((project) => project.id);
assert.equal(publicProjectIds.includes("quarto"), false);
assert.equal(publicProjectIds.includes("cineflex"), false);
assert.equal(publicProjectIds.includes("gemini-clone"), false);
assert.equal(publicProjectIds.includes("apple-clone"), true);
assert.equal(publicProjectIds.includes("carlic-case-study"), true);
assert.equal(publicKnowledge.projects.find((project) => project.id === "carlic-case-study").displayName.value, "Carclic");

const publicDuchess = publicKnowledge.projects.find((project) => project.id === "duchess-pastry");
assert.equal(publicDuchess.year, undefined);
assert.equal(publicDuchess.summary, undefined);
assert.equal(publicDuchess.technologies, undefined);

const publicLearnLogicify = publicKnowledge.experiences.find((item) => item.id === "learnlogicify");
assert.equal(publicLearnLogicify.employmentType.value, "full-time");
assert.equal(publicLearnLogicify.company.value, "LearnLogicify Technologies LLP");

const projectIds = new Set(canonicalKnowledge.projects.map((project) => project.id));
const experienceIds = new Set(canonicalKnowledge.experiences.map((experience) => experience.id));
const mediaIds = new Set(canonicalKnowledge.media.map((item) => item.id));
const freelanceIds = new Set(canonicalKnowledge.freelanceEngagements.map((item) => item.id));

for (const experience of canonicalKnowledge.experiences) {
  for (const projectId of experience.projectIds) assert.equal(projectIds.has(projectId), true);
  for (const mediaId of experience.mediaIds) assert.equal(mediaIds.has(mediaId), true);
}

for (const engagement of canonicalKnowledge.freelanceEngagements) {
  for (const projectId of engagement.projectIds) assert.equal(projectIds.has(projectId), true);
}

for (const project of canonicalKnowledge.projects) {
  for (const mediaId of project.mediaIds) assert.equal(mediaIds.has(mediaId), true);
  for (const experienceId of project.relatedExperienceIds ?? []) assert.equal(experienceIds.has(experienceId), true);
  for (const engagementId of project.relatedFreelanceEngagementIds ?? []) assert.equal(freelanceIds.has(engagementId), true);
  for (const relatedId of project.relatedProjectIds ?? []) assert.equal(projectIds.has(relatedId), true);
}

for (const skill of canonicalKnowledge.skills) {
  for (const projectId of skill.relatedProjectIds) assert.equal(projectIds.has(projectId), true);
  for (const experienceId of skill.relatedExperienceIds ?? []) assert.equal(experienceIds.has(experienceId), true);
}

for (const item of canonicalKnowledge.media) {
  for (const projectId of item.projectIds) assert.equal(projectIds.has(projectId), true);
  assert.equal(item.src.includes("quarto.mp4"), false);
}

assert.equal(
  canonicalKnowledge.media.some((item) => item.projectIds.includes("learnlogicify-landing-lms") && item.type === "video"),
  false,
);
assert.equal(canonicalKnowledge.skills.find((skill) => skill.id === "figma").relatedProjectIds.includes("carlic-case-study"), true);
assert.equal(
  canonicalKnowledge.skills.find((skill) => skill.id === "brand-identity").relatedProjectIds.includes("driplingua-branding"),
  true,
);

const promptKnowledge = getPublicChatbotPromptKnowledge();
assert.equal(promptKnowledge.projects.some((project) => project.id === "quarto"), false);
assert.equal(promptKnowledge.projects.some((project) => project.id === "cineflex"), false);
assert.equal(promptKnowledge.projects.some((project) => project.id === "gemini-clone"), false);
assert.equal(promptKnowledge.projects.find((project) => project.id === "carlic-case-study").displayName, "Carclic");
assert.equal(promptKnowledge.projects.find((project) => project.id === "duchess-pastry").technologies, undefined);
assert.equal(promptKnowledge.projects.find((project) => project.id === "duchess-pastry").year, undefined);
assert.equal(promptKnowledge.experiences.find((item) => item.id === "learnlogicify").employmentType, "full-time");
assert.equal(JSON.stringify(promptKnowledge).includes("src/"), false);
assert.equal(promptKnowledge.media, undefined);

const promptSource = fs.readFileSync(path.join(root, "src/lib/ashwin-llm/prompt.ts"), "utf8");
const routeSource = fs.readFileSync(path.join(root, "src/app/api/chat/route.ts"), "utf8");
const aboutSource = fs.readFileSync(path.join(root, "src/app/about/components/AboutContent.tsx"), "utf8");
assert.match(promptSource, /getPublicChatbotPromptKnowledge/);
assert.doesNotMatch(promptSource, /from "\.\/knowledge"/);
assert.match(aboutSource, /from "@\/lib\/ashwin-llm\/knowledge"/);
assert.match(routeSource, /gemini-3.5-flash-lite/);
assert.match(routeSource, /gemini-3.5-flash/);

console.log("Ashwin LLM compatibility checks passed.");
