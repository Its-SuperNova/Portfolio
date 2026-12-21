import { useEffect } from "react";
import { useLenis } from "lenis/react";

export function useChatScrollLock(locked) {
  const lenis = useLenis();

  useEffect(() => {
    if (!locked) return undefined;

    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      htmlBackground: html.style.backgroundColor,
      bodyBackground: body.style.backgroundColor,
    };
    const paintDarkBackground = window.matchMedia("(max-width: 768px)").matches;

    lenis?.stop();
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    if (paintDarkBackground) {
      html.style.backgroundColor = "rgb(41, 41, 41)";
      body.style.backgroundColor = "rgb(41, 41, 41)";
    }

    return () => {
      html.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
      body.style.position = previous.bodyPosition;
      body.style.top = previous.bodyTop;
      body.style.left = previous.bodyLeft;
      body.style.right = previous.bodyRight;
      body.style.width = previous.bodyWidth;
      html.style.backgroundColor = previous.htmlBackground;
      body.style.backgroundColor = previous.bodyBackground;
      window.scrollTo(0, scrollY);
      lenis?.start();
    };
  }, [locked, lenis]);
}
