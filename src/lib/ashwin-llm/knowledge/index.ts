import { achievements } from "./achievements";
import { career } from "./career";
import { conflicts } from "./conflicts";
import { education } from "./education";
import { experiences } from "./experiences";
import { faq } from "./faq";
import { freelanceEngagements, freelancePractice } from "./freelance";
import { learning } from "./learning";
import { media } from "./media";
import { ownership } from "./ownership";
import { profile } from "./profile";
import { projects } from "./projects";
import { skills } from "./skills";

/** Canonical graph. The live chatbot reads the public projection of this graph. */
export const canonicalKnowledge = {
  profile,
  education,
  career,
  experiences,
  freelancePractice,
  freelanceEngagements,
  projects,
  skills,
  media,
  learning,
  achievements,
  faq,
  conflicts,
  ownership,
};

export type CanonicalKnowledge = typeof canonicalKnowledge;
