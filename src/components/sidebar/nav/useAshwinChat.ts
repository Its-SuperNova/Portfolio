import { useCallback, useEffect, useRef, useState } from "react";

import {
  MAX_ASSISTANT_MESSAGE_CHARS,
  MAX_HISTORY_MESSAGES,
  MAX_USER_MESSAGE_CHARS,
} from "@/lib/ashwin-llm/limits";
import type { ChatMessage, ModelStep } from "@/lib/ashwin-llm/validation";

const FALLBACK_ERROR = "Something went wrong. Please try again.";
const NETWORK_ERROR = "Couldn't reach Ashwin LLM. Check your connection and try again.";

/** An error whose message is safe to show the visitor. */
class ChatRequestError extends Error {}

function buildHistory(messages: ChatMessage[]): ChatMessage[] {
  const recent = messages.slice(-MAX_HISTORY_MESSAGES).map((message) =>
    message.role === "assistant"
      ? { ...message, content: message.content.slice(0, MAX_ASSISTANT_MESSAGE_CHARS) }
      : message,
  );
  const firstUser = recent.findIndex((message) => message.role === "user");
  return firstUser === -1 ? [] : recent.slice(firstUser);
}

async function readError(response: Response): Promise<string> {
  try {
    const data: unknown = await response.json();
    if (data && typeof data === "object" && "error" in data && typeof data.error === "string") {
      return data.error;
    }
  } catch {
    // Non-JSON error body (e.g. proxy error page).
  }
  return FALLBACK_ERROR;
}

export function useAshwinChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  /** Sends a question. Resolves to false if it wasn't answered, so the caller can restore the draft. */
  const send = useCallback(
    async (text: string): Promise<boolean> => {
      const content = text.trim();
      if (!content || isLoading) return false;
      if (content.length > MAX_USER_MESSAGE_CHARS) {
        setError(`Please keep questions under ${MAX_USER_MESSAGE_CHARS} characters.`);
        return false;
      }

      const history = buildHistory([...messages, { role: "user", content }]);
      const controller = new AbortController();
      controllerRef.current = controller;

      setMessages((current) => [...current, { role: "user", content }]);
      setError(null);
      setIsLoading(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
          signal: controller.signal,
        });

        if (!response.ok) throw new ChatRequestError(await readError(response));

        const data: unknown = await response.json().catch(() => null);
        const reply =
          data && typeof data === "object" && "reply" in data && typeof data.reply === "string"
            ? data.reply
            : null;
        if (!reply) throw new ChatRequestError(FALLBACK_ERROR);
        const steps =
          data && typeof data === "object" && "steps" in data && Array.isArray(data.steps) && data.steps.length
            ? (data.steps as ModelStep[])
            : undefined;

        setMessages((current) => [...current, { role: "assistant", content: reply, steps }]);
        return true;
      } catch (err) {
        if (controller.signal.aborted) return false;
        // Drop the unanswered question so history keeps alternating user/assistant turns.
        setMessages((current) => current.slice(0, -1));
        setError(err instanceof ChatRequestError ? err.message : NETWORK_ERROR);
        return false;
      } finally {
        if (controllerRef.current === controller) {
          controllerRef.current = null;
          setIsLoading(false);
        }
      }
    },
    [isLoading, messages],
  );

  const clear = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    setMessages([]);
    setError(null);
    setIsLoading(false);
  }, []);

  return { messages, isLoading, error, send, clear };
}
