import React, { useEffect, useState } from 'react'
import { AiStatus, AiStatusIcon } from '@/components/ui/ai-status';

const STEPS = [
  { state: "thinking", label: "Thinking" },
  { state: "searching", label: "Searching files", detail: "profile" },
  { state: "analyzing", label: "Analyzing", detail: "experience and projects" },
  { state: "writing", label: "Writing" },
];

const STATES = {
  searching: {
    label: "Searching files",
    icon: <AiStatusIcon state="researching" />,
  },
};

export default function ChatStatus({ className }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStep(1), 1100),
      window.setTimeout(() => setStep(2), 2400),
      window.setTimeout(() => setStep(3), 3800),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  const current = STEPS[step];

  return (
    <AiStatus
      className={className}
      state={current.state}
      states={STATES}
      label={current.label}
      detail={current.detail}
      timer
    />
  );
}
