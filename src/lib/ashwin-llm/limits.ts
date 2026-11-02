/** Shared by the chat UI and `/api/chat`, so client-side trimming and server-side validation agree. */

/** Longest question a visitor can send. */
export const MAX_USER_MESSAGE_CHARS = 1_000;

/** Longest assistant reply accepted back as history. Replies are capped well below this by max output tokens. */
export const MAX_ASSISTANT_MESSAGE_CHARS = 8_000;

/** How many recent messages (user + assistant) are sent as context. */
export const MAX_HISTORY_MESSAGES = 20;

/** Model steps (thoughts + output) stored per assistant reply and resent as history. */
export const MAX_STEPS_PER_MESSAGE = 8;

/** Opaque thought signatures returned by Gemini; real ones are a few KB. */
export const MAX_THOUGHT_SIGNATURE_CHARS = 32_000;

/** Serialized size cap for one assistant message's steps. */
export const MAX_STEPS_JSON_CHARS = 48_000;

/** Hard cap on the raw request body. */
export const MAX_REQUEST_BYTES = 256 * 1024;
