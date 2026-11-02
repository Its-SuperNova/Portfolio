import {
  MAX_ASSISTANT_MESSAGE_CHARS,
  MAX_HISTORY_MESSAGES,
  MAX_STEPS_JSON_CHARS,
  MAX_STEPS_PER_MESSAGE,
  MAX_THOUGHT_SIGNATURE_CHARS,
  MAX_USER_MESSAGE_CHARS,
} from "./limits";

export type TextPart = { type: "text"; text: string };

export type ThoughtStep = { type: "thought"; signature?: string; summary?: TextPart[] };

export type ModelOutputStep = { type: "model_output"; content: TextPart[] };

/**
 * What the model produced for one reply. Gemini requires thought steps (and their signatures)
 * to be resent unchanged in stateless multi-turn conversations, so the client keeps them
 * alongside the visible reply and sends them back as history.
 */
export type ModelStep = ThoughtStep | ModelOutputStep;

export type ChatMessage =
  | { role: "user"; content: string }
  | { role: "assistant"; content: string; steps?: ModelStep[] };

type ParseResult = { ok: true; messages: ChatMessage[] } | { ok: false; error: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function toTextParts(value: unknown, maxChars: number): TextPart[] | null {
  if (!Array.isArray(value) || value.length > MAX_STEPS_PER_MESSAGE) return null;
  const parts: TextPart[] = [];
  for (const part of value) {
    if (!isRecord(part) || part.type !== "text" || typeof part.text !== "string") return null;
    if (part.text.length > maxChars) return null;
    parts.push({ type: "text", text: part.text });
  }
  return parts;
}

/** Strictly validates steps sent back by the client. Returns null if anything is off. */
function parseSteps(value: unknown): ModelStep[] | null {
  if (!Array.isArray(value) || value.length > MAX_STEPS_PER_MESSAGE) return null;
  if (JSON.stringify(value).length > MAX_STEPS_JSON_CHARS) return null;

  const steps: ModelStep[] = [];
  for (const step of value) {
    if (!isRecord(step)) return null;

    if (step.type === "thought") {
      const thought: ThoughtStep = { type: "thought" };
      if (step.signature !== undefined) {
        if (typeof step.signature !== "string" || step.signature.length > MAX_THOUGHT_SIGNATURE_CHARS) return null;
        thought.signature = step.signature;
      }
      if (step.summary !== undefined) {
        const summary = toTextParts(step.summary, MAX_ASSISTANT_MESSAGE_CHARS);
        if (!summary) return null;
        thought.summary = summary;
      }
      steps.push(thought);
    } else if (step.type === "model_output") {
      const content = toTextParts(step.content, MAX_ASSISTANT_MESSAGE_CHARS);
      if (!content || content.length === 0) return null;
      steps.push({ type: "model_output", content });
    } else {
      return null;
    }
  }

  return steps.some((step) => step.type === "model_output") ? steps : null;
}

/**
 * Keeps only the parts of Gemini's output steps that are needed to continue the conversation:
 * thought signatures/text summaries and text output. Everything else (tool calls, images,
 * annotations) is dropped.
 */
export function sanitizeModelSteps(value: unknown): ModelStep[] {
  if (!Array.isArray(value)) return [];

  const steps: ModelStep[] = [];
  for (const step of value) {
    if (!isRecord(step)) continue;

    if (step.type === "thought") {
      const thought: ThoughtStep = { type: "thought" };
      if (typeof step.signature === "string") thought.signature = step.signature;
      if (Array.isArray(step.summary)) {
        const summary = step.summary.filter(
          (part): part is TextPart => isRecord(part) && part.type === "text" && typeof part.text === "string",
        );
        if (summary.length) thought.summary = summary.map(({ text }) => ({ type: "text", text }));
      }
      steps.push(thought);
    } else if (step.type === "model_output" && Array.isArray(step.content)) {
      const content = step.content
        .filter((part): part is TextPart => isRecord(part) && part.type === "text" && typeof part.text === "string")
        .map(({ text }) => ({ type: "text" as const, text }));
      if (content.length) steps.push({ type: "model_output", content });
    }
  }

  if (steps.length > MAX_STEPS_PER_MESSAGE || JSON.stringify(steps).length > MAX_STEPS_JSON_CHARS) return [];
  return steps;
}

export function parseChatRequest(body: unknown): ParseResult {
  if (!isRecord(body) || !Array.isArray(body.messages)) {
    return { ok: false, error: "Expected a JSON body with a messages array." };
  }

  const raw = body.messages;
  if (raw.length === 0) return { ok: false, error: "Ask a question to get started." };
  if (raw.length > MAX_HISTORY_MESSAGES) return { ok: false, error: "This conversation is too long. Clear the chat and try again." };

  const messages: ChatMessage[] = [];
  for (const [index, item] of raw.entries()) {
    if (!isRecord(item) || typeof item.content !== "string") {
      return { ok: false, error: "Each message needs a role and text content." };
    }

    const expectedRole = index % 2 === 0 ? "user" : "assistant";
    if (item.role !== expectedRole) {
      return { ok: false, error: "Messages must alternate between you and Ashwin LLM, starting with you." };
    }

    const content = item.content.trim();
    if (!content) return { ok: false, error: "Messages can't be empty." };

    if (item.role === "user") {
      if (content.length > MAX_USER_MESSAGE_CHARS) {
        return { ok: false, error: `Please keep questions under ${MAX_USER_MESSAGE_CHARS} characters.` };
      }
      messages.push({ role: "user", content });
      continue;
    }

    if (content.length > MAX_ASSISTANT_MESSAGE_CHARS) {
      return { ok: false, error: "Conversation history is invalid. Clear the chat and try again." };
    }
    if (item.steps === undefined) {
      messages.push({ role: "assistant", content });
      continue;
    }
    const steps = parseSteps(item.steps);
    if (!steps) return { ok: false, error: "Conversation history is invalid. Clear the chat and try again." };
    messages.push({ role: "assistant", content, steps });
  }

  if (messages[messages.length - 1].role !== "user") {
    return { ok: false, error: "The last message must be your question." };
  }

  return { ok: true, messages };
}
