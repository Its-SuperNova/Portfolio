import React, { useCallback, useEffect, useRef, useState } from 'react'
import styles from './style.module.scss';
import { motion } from 'framer-motion';
import { menuSlide } from '../anim';
import Curve from './Curve';
import MessageText from './MessageText';
import BotReply from './BotReply';
import ReplyCards, { getReplyCards } from './ReplyCards';
import AIConversation from '@/components/smoothui/ai-conversation';
import ChatStatus from './ChatStatus';
import { MAX_USER_MESSAGE_CHARS } from '@/lib/ashwin-llm/limits';

const SUGGESTIONS = [
  "Who is Ashwin beyond the screen?",
  "What has he been building lately?",
  "Got an idea we could work on?",
];

export default function Nav({ chat, onClose }) {
  const { messages, isLoading, error, send, clear } = chat;
  const [question, setQuestion] = useState("");
  const [revealedThrough, setRevealedThrough] = useState(() => messages.length - 1);
  const [streamTick, setStreamTick] = useState(0);
  const inputRef = useRef(null);
  const menuRef = useRef(null);
  const wasLoading = useRef(isLoading);
  const hasMessages = messages.length > 0;

  // Mobile browsers report 100vh as the large viewport, so a full-height panel
  // can extend under the URL bar / bottom toolbar. Track the visible viewport.
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const sync = () => {
      const viewport = window.visualViewport;
      const height = Math.round(viewport?.height ?? window.innerHeight);
      const offsetTop = Math.round(viewport?.offsetTop ?? 0);
      menu.style.height = `${height}px`;
      menu.style.top = `${offsetTop}px`;
    };

    sync();
    window.visualViewport?.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    window.addEventListener("orientationchange", sync);

    return () => {
      window.visualViewport?.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("orientationchange", sync);
    };
  }, []);
  const streamingIndex =
    messages.at(-1)?.role === "assistant" && revealedThrough < messages.length - 1
      ? messages.length - 1
      : -1;
  const busy = isLoading || streamingIndex >= 0;

  // The input is disabled while a reply loads, which drops focus; hand it back afterwards.
  useEffect(() => {
    if (wasLoading.current && !busy) inputRef.current?.focus();
    wasLoading.current = busy;
  }, [busy]);

  const submit = async (text) => {
    const content = text.trim();
    if (!content || busy) return;
    setQuestion("");
    const answered = await send(content);
    if (!answered) setQuestion((current) => current || content);
  };

  const handleGrow = useCallback(() => {
    setStreamTick((tick) => tick + 1);
  }, []);

  const handleSettled = useCallback((index) => {
    setRevealedThrough((current) => Math.max(current, index));
  }, []);

  const handleClear = () => {
    clear();
    setQuestion("");
    setRevealedThrough(-1);
    inputRef.current?.focus();
  };

  return (
    <motion.div ref={menuRef} variants={menuSlide} initial="initial" animate="enter" exit="exit" className={styles.menu} data-lenis-prevent>
        <div className={styles.actions}>
          <button type="button" className={styles.iconButton} onClick={handleClear} aria-label="Clear chat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
          </button>
          <button type="button" className={styles.iconButton} onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className={styles.body}>
          <div className={`${styles.chat} ${hasMessages ? styles.chatActive : ""}`}>
            {hasMessages ? (
                <AIConversation
                  className={styles.thread}
                  contentKey={`${messages.length}-${isLoading}-${streamTick}-${revealedThrough}`}
                  jumpButtonClassName="border-white/10 bg-[#1f1f1f]/90 text-white/80 hover:text-white"
                >
                  <div className={styles.messages} role="log" aria-live="polite" aria-label="Conversation with Ashwin LLM">
                    {messages.map((message, index) =>
                      message.role === "user" ? (
                        <div key={index} className={styles.userMessage}>
                          <MessageText text={message.content} />
                        </div>
                      ) : (
                        <div key={index} className={styles.botReply}>
                          <div className={styles.botMessage}>
                            <BotReply
                              text={message.content}
                              animate={index === streamingIndex}
                              onGrow={handleGrow}
                              onSettled={() => handleSettled(index)}
                            />
                          </div>
                          {index !== streamingIndex && (
                            <ReplyCards cards={getReplyCards(messages[index - 1]?.content, message.content)} />
                          )}
                        </div>
                      ),
                    )}
                    {isLoading && <ChatStatus className={styles.loader} />}
                  </div>
                </AIConversation>
            ) : (
              <>
                <h3 className={styles.greeting}>Hey, what&apos;s up?</h3>
                <ul className={styles.suggestions}>
                  {SUGGESTIONS.map((suggestion) => (
                    <li key={suggestion}>
                      <button type="button" onClick={() => submit(suggestion)} disabled={busy}>
                        <span className={styles.arrow} aria-hidden="true">↳</span>
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {error && <p className={styles.error} role="alert">{error}</p>}
            <form
              className={styles.ask}
              onSubmit={(e) => {
                e.preventDefault();
                submit(question);
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
                  e.preventDefault();
                  submit(question);
                }}
                placeholder="Ask about Ashwin..."
                aria-label="Ask about Ashwin"
                maxLength={MAX_USER_MESSAGE_CHARS}
                disabled={busy}
                autoComplete="off"
              />
              <button type="submit" aria-label="Send" disabled={busy || !question.trim()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 19V5" />
                  <path d="m5 12 7-7 7 7" />
                </svg>
              </button>
            </form>
          </div>
        </div>
        <Curve />
    </motion.div>
  )
}
