import { canonicalKnowledge } from "../index";
import type { Fact } from "../schema/common";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function isFact(value: unknown): value is Fact<unknown> {
  return isRecord(value) && typeof value.status === "string" && typeof value.visibility === "string" && Array.isArray(value.sources);
}

function isVerifiedPublicFact(fact: Fact<unknown>): boolean {
  return fact.visibility === "public" && fact.status === "verified" && fact.value !== undefined;
}

/**
 * Recursively keeps only public records and verified public facts.
 * Conflicted, private, unknown and incomplete facts are omitted rather than rewritten.
 */
export function projectPublicValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value
      .map((item) => projectPublicValue(item))
      .filter((item) => item !== undefined);
  }

  if (!isRecord(value)) return value;

  if (isFact(value)) {
    if (!isVerifiedPublicFact(value)) return undefined;
    return {
      ...value,
      value: projectPublicValue(value.value),
    };
  }

  if (value.visibility !== undefined && value.visibility !== "public") {
    return undefined;
  }

  const projected: Record<string, unknown> = {};
  for (const [key, nested] of Object.entries(value)) {
    const next = projectPublicValue(nested);
    if (next !== undefined) projected[key] = next;
  }
  return projected;
}

function collectFacts(value: unknown, facts: Fact<unknown>[] = []): Fact<unknown>[] {
  if (Array.isArray(value)) {
    for (const item of value) collectFacts(item, facts);
    return facts;
  }
  if (!isRecord(value)) return facts;
  if (isFact(value)) {
    facts.push(value);
    collectFacts(value.value, facts);
    return facts;
  }
  for (const nested of Object.values(value)) collectFacts(nested, facts);
  return facts;
}

export function getPublicChatbotKnowledge() {
  return projectPublicValue({
    profile: canonicalKnowledge.profile,
    education: canonicalKnowledge.education,
    career: canonicalKnowledge.career,
    experiences: canonicalKnowledge.experiences,
    freelancePractice: canonicalKnowledge.freelancePractice,
    freelanceEngagements: canonicalKnowledge.freelanceEngagements,
    projects: canonicalKnowledge.projects,
    skills: canonicalKnowledge.skills,
    media: canonicalKnowledge.media,
    achievements: canonicalKnowledge.achievements,
    faq: canonicalKnowledge.faq,
  });
}

export function getPublicChatbotFacts(): Fact<unknown>[] {
  return collectFacts(getPublicChatbotKnowledge());
}

function unwrapPublicValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => unwrapPublicValue(item)).filter((item) => item !== undefined);
  }

  if (!isRecord(value)) return value;

  if (isFact(value)) {
    return unwrapPublicValue(value.value);
  }

  const unwrapped: Record<string, unknown> = {};
  for (const [key, nested] of Object.entries(value)) {
    if (key === "sources" || key === "visibility" || key === "conflictId") continue;
    const next = unwrapPublicValue(nested);
    if (next !== undefined) unwrapped[key] = next;
  }
  return unwrapped;
}

/**
 * Prompt-facing view of verified public chatbot knowledge.
 * Fact wrappers, source paths and media asset records are omitted so the model
 * sees confirmed values only.
 */
export function getPublicChatbotPromptKnowledge() {
  const publicKnowledge = getPublicChatbotKnowledge();
  if (!isRecord(publicKnowledge)) return publicKnowledge;

  const career = publicKnowledge.career;
  const confirmedCareer = Array.isArray(career)
    ? career.filter((milestone) => {
        if (!isRecord(milestone) || typeof milestone.description !== "string") return true;
        return !milestone.description.includes("not independently reconfirmed");
      })
    : career;

  const promptKnowledge: Record<string, unknown> = { ...publicKnowledge, career: confirmedCareer };
  delete promptKnowledge.media;
  return unwrapPublicValue(promptKnowledge);
}
