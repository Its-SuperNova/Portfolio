import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InteractiveHoverButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  href?: string;
  accentClassName?: string;
  hoverLabelClassName?: string;
}

const InteractiveHoverButton = React.forwardRef<
  HTMLButtonElement,
  InteractiveHoverButtonProps
>(
  (
    {
      text = "Button",
      href,
      className,
      accentClassName = "bg-primary",
      hoverLabelClassName = "text-primary-foreground",
      ...props
    },
    ref,
  ) => {
    const classes = cn(
      "group relative inline-flex h-14 cursor-pointer items-center overflow-hidden rounded-full border-0 bg-[#F7F7F7] pl-8 pr-7 text-center font-semibold",
      className,
    );
    const content = (
      <>
        <span className="relative z-10 flex items-center gap-1.5 transition-all duration-300 group-hover:translate-x-8 group-hover:opacity-0">
          <span
            aria-hidden
            className="size-2 shrink-0 rounded-full opacity-0"
          />
          {text}
        </span>
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2 translate-x-12 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100",
            hoverLabelClassName,
          )}
        >
          <span>{text}</span>
          <ArrowRight className="size-4" />
        </div>
        <div
          className={cn(
            "pointer-events-none absolute left-8 top-1/2 size-2 shrink-0 -translate-y-1/2 rounded-full transition-all duration-300 group-hover:left-0 group-hover:top-0 group-hover:h-full group-hover:w-full group-hover:translate-y-0 group-hover:scale-[1.8]",
            accentClassName,
          )}
        />
      </>
    );

    if (href) {
      return (
        <Link href={href} ref={ref as React.Ref<HTMLAnchorElement>} className={classes}>
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {content}
      </button>
    );
  },
);

InteractiveHoverButton.displayName = "InteractiveHoverButton";

export { InteractiveHoverButton };
