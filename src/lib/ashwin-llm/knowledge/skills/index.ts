import { creativeToolSkills } from "./creative-tools";
import { designSkills } from "./design";
import { engineeringSkills } from "./engineering";
import type { SkillRecord } from "../schema/skill";

export const skills: SkillRecord[] = [...engineeringSkills, ...designSkills, ...creativeToolSkills];
