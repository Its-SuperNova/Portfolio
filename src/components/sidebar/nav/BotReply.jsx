import React, { useEffect, useRef, useState } from 'react'
import { StreamingResponse } from '@/components/ui/streaming-response';

const LINK_PATTERN = /(https?:\/\/[^\s<>()*]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
const TRAILING_PUNCTUATION = /[.,!?;:]+$/;

function toStreamText(text) {
  return text.replace(LINK_PATTERN, (part) => {
    const trailing = part.match(TRAILING_PUNCTUATION)?.[0] ?? "";
    const value = trailing ? part.slice(0, -trailing.length) : part;
    const href = value.startsWith("http") ? value : `mailto:${value}`;
    return `[${value}](${href})${trailing}`;
  });
}

export default function BotReply({ text, animate, onGrow, onSettled }) {
  const rootRef = useRef(null);
  const onGrowRef = useRef(onGrow);
  const onSettledRef = useRef(onSettled);
  const [status, setStatus] = useState(animate ? "streaming" : "done");
  const streamText = toStreamText(text);

  onGrowRef.current = onGrow;
  onSettledRef.current = onSettled;

  useEffect(() => {
    if (!animate) return undefined;

    const root = rootRef.current;
    if (!root) return undefined;

    let lastText = "";
    let stableSince = Date.now();
    const timer = window.setInterval(() => {
      const stream = root.querySelector('[data-slot="streaming-response"]');
      const current = stream?.textContent ?? "";
      if (current !== lastText) {
        lastText = current;
        stableSince = Date.now();
        onGrowRef.current?.();
        return;
      }
      if (status === "streaming" && current && Date.now() - stableSince > 480) {
        setStatus("done");
        return;
      }
      if (status === "done" && stream?.getAttribute("aria-busy") === "false") {
        onSettledRef.current?.();
      }
    }, 120);

    return () => window.clearInterval(timer);
  }, [animate, status, streamText]);

  return (
    <div ref={rootRef}>
      <StreamingResponse text={streamText} status={status} speed={14} actions={false} />
    </div>
  );
}
