"use client";

import { useEffect, useRef, useState } from "react";

type NumberTickerProps = {
  end?: number;
  start?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  /** When set, the ticker follows this value (0–100) instead of a timed run. */
  value?: number;
};

function NumberTicker({
  end = 100,
  start = 0,
  duration = 2,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
  value,
}: NumberTickerProps) {
  const [shown, setShown] = useState(value ?? start);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (value !== undefined) {
      setShown(value);
      return;
    }

    let frame: number;
    startTimeRef.current = null;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;

      const progress = timestamp - startTimeRef.current;
      const percent = Math.min(progress / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - percent, 3);
      setShown(start + (end - start) * eased);

      if (percent < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [start, end, duration, value]);

  return (
    <span className={className}>
      {prefix}
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default NumberTicker;
