/**
 * Compatibility facade.
 *
 * About still imports `knowledge` from this file.
 * The exported object is the unchanged legacy payload.
 * The live Gemini prompt reads verified public canonical knowledge instead.
 */
export { legacyKnowledge as knowledge } from "./knowledge/adapters/legacy-knowledge";
export type { LegacyKnowledge } from "./knowledge/adapters/legacy-knowledge";
