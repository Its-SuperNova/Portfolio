import { GoogleGenAI, type Interactions } from "@google/genai";
import { type NextRequest, NextResponse } from "next/server";

import { MAX_REQUEST_BYTES } from "@/lib/ashwin-llm/limits";
import { getSystemInstruction } from "@/lib/ashwin-llm/prompt";
import { createRateLimiter } from "@/lib/ashwin-llm/rate-limit";
import { type ChatMessage, parseChatRequest, sanitizeModelSteps } from "@/lib/ashwin-llm/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const DEFAULT_FALLBACK_MODEL = "gemini-3.5-flash";
/** Per attempt; two attempts (primary + fallback) must fit inside maxDuration. */
const GEMINI_TIMEOUT_MS = 22_000;
const MAX_OUTPUT_TOKENS = 1024;

const perMinuteLimit = createRateLimiter({ limit: 8, windowMs: 60_000 });
const perHourLimit = createRateLimiter({ limit: 60, windowMs: 60 * 60_000 });

let client: GoogleGenAI | null = null;

function getClient(apiKey: string): GoogleGenAI {
  client ??= new GoogleGenAI({ apiKey });
  return client;
}

function errorResponse(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, { status, headers });
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isCrossOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== request.headers.get("host");
  } catch {
    return true;
  }
}

/**
 * Rebuilds the stateless history. Assistant turns are replayed from the model's own steps when
 * available, since Gemini needs prior thought signatures back unchanged.
 */
function toInteractionSteps(messages: ChatMessage[], { withModelSteps }: { withModelSteps: boolean }): Interactions.Step[] {
  return messages.flatMap((message): Interactions.Step[] => {
    if (message.role === "user") {
      return [{ type: "user_input", content: [{ type: "text", text: message.content }] }];
    }
    if (withModelSteps && message.steps?.length) {
      return message.steps;
    }
    return [{ type: "model_output", content: [{ type: "text", text: message.content }] }];
  });
}

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const { status, statusCode } = error as { status?: unknown; statusCode?: unknown };
  if (typeof status === "number") return status;
  if (typeof statusCode === "number") return statusCode;
  return undefined;
}

const TIMEOUT_ERROR_NAMES = new Set(["APIConnectionTimeoutError", "RequestTimeoutError", "TimeoutError", "AbortError"]);

function isTimeoutError(error: unknown): boolean {
  return error instanceof Error && TIMEOUT_ERROR_NAMES.has(error.name);
}

/** Overload, quota and timeout failures are worth trying again on another model. */
function isRetryableError(error: unknown): boolean {
  const status = getErrorStatus(error);
  return isTimeoutError(error) || status === 429 || (status !== undefined && status >= 500);
}

export async function POST(request: NextRequest) {
  if (isCrossOrigin(request)) {
    return errorResponse("Forbidden.", 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return errorResponse("Content-Type must be application/json.", 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_REQUEST_BYTES) {
    return errorResponse("Request is too large.", 413);
  }

  const ip = getClientIp(request);
  for (const limiter of [perMinuteLimit, perHourLimit]) {
    const { allowed, retryAfterSeconds } = limiter(ip);
    if (!allowed) {
      return errorResponse("You're sending messages too quickly. Please wait a moment and try again.", 429, {
        "Retry-After": String(retryAfterSeconds),
      });
    }
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_REQUEST_BYTES) return errorResponse("Request is too large.", 413);
    body = JSON.parse(raw);
  } catch {
    return errorResponse("Invalid JSON body.", 400);
  }

  const parsed = parseChatRequest(body);
  if (!parsed.ok) {
    return errorResponse(parsed.error, 400);
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    console.error("[ashwin-llm] GEMINI_API_KEY is not configured.");
    return errorResponse("Ashwin LLM isn't available right now. Please try again later.", 503);
  }

  const ai = getClient(apiKey);
  const hasModelSteps = parsed.messages.some((message) => message.role === "assistant" && message.steps?.length);
  const models = [
    ...new Set([
      process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL,
      process.env.GEMINI_FALLBACK_MODEL?.trim() || DEFAULT_FALLBACK_MODEL,
    ]),
  ];

  const ask = (model: string, withModelSteps: boolean) =>
    ai.interactions.create(
      {
        model,
        input: toInteractionSteps(parsed.messages, { withModelSteps }),
        system_instruction: getSystemInstruction(),
        generation_config: {
          thinking_level: "minimal",
          max_output_tokens: MAX_OUTPUT_TOKENS,
        },
        // Don't retain visitor conversations on Google's side.
        store: false,
      },
      { timeout_ms: GEMINI_TIMEOUT_MS, retries: { strategy: "none" } },
    );

  const askModel = async (model: string): Promise<Interactions.Interaction> => {
    try {
      return await ask(model, true);
    } catch (error) {
      // Stale or tampered thought signatures are rejected with a 400; answer from the plain-text history instead.
      if (!hasModelSteps || getErrorStatus(error) !== 400) throw error;
      console.warn("[ashwin-llm] Model steps rejected; retrying with text-only history.", { model });
      return ask(model, false);
    }
  };

  try {
    let interaction: Interactions.Interaction | undefined;
    for (const [index, model] of models.entries()) {
      try {
        interaction = await askModel(model);
        break;
      } catch (error) {
        if (index === models.length - 1 || !isRetryableError(error)) throw error;
        console.warn("[ashwin-llm] Model unavailable; trying fallback.", {
          model,
          name: error instanceof Error ? error.name : typeof error,
          status: getErrorStatus(error),
        });
      }
    }
    if (!interaction) throw new Error("No model attempted.");

    const reply = interaction.output_text?.trim();
    if (!reply) {
      console.error("[ashwin-llm] Empty model response.", { status: interaction.status });
      return errorResponse("I couldn't come up with an answer to that. Try rephrasing your question.", 502);
    }

    return NextResponse.json(
      { reply, steps: sanitizeModelSteps(interaction.steps) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const status = getErrorStatus(error);
    // Log only metadata — never the conversation or raw provider error text.
    console.error("[ashwin-llm] Gemini request failed.", {
      name: error instanceof Error ? error.name : typeof error,
      status,
    });

    if (isTimeoutError(error)) {
      return errorResponse("That took too long. Please try again.", 504);
    }
    if (status === 429 || status === 503) {
      return errorResponse("Ashwin LLM is getting a lot of questions right now. Please try again shortly.", 503);
    }
    return errorResponse("Something went wrong while answering. Please try again.", 502);
  }
}
