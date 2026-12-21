"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

const TRANSPARENT = new Set(["transparent", "rgba(0, 0, 0, 0)"]);

function isTransparent(color: string) {
  return !color || TRANSPARENT.has(color);
}

function isViewportPinned(element: Element) {
  const position = getComputedStyle(element).position;
  return position === "fixed" || position === "sticky";
}

function isInsidePinned(element: Element) {
  let node: Element | null = element;
  while (node && node !== document.documentElement) {
    if (isViewportPinned(node)) return true;
    node = node.parentElement;
  }
  return false;
}

function readBackgroundAt(x: number, y: number) {
  const stack = document.elementsFromPoint(x, y);

  for (const element of stack) {
    if (isInsidePinned(element)) continue;

    let node: Element | null = element;
    while (node && !isViewportPinned(node)) {
      const background = getComputedStyle(node).backgroundColor;
      if (!isTransparent(background)) return background;
      node = node.parentElement;
    }
  }

  return "";
}

function setThemeColor(color: string) {
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", color);
}

export default function SafariCanvasTint() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    let frame = 0;

    const apply = () => {
      frame = 0;
      if (body.style.position === "fixed") return;

      if (document.querySelector("[data-preloader]")) {
        const color = "rgb(0, 0, 0)";
        if (html.style.backgroundColor !== color) html.style.backgroundColor = color;
        if (body.style.backgroundColor !== color) body.style.backgroundColor = color;
        setThemeColor(color);
        return;
      }

      const x = Math.round(window.innerWidth / 2);
      const topColor = readBackgroundAt(x, 2);
      const bottomColor = readBackgroundAt(
        x,
        Math.max(2, window.innerHeight - 2)
      );
      const scrollBottom = window.scrollY + window.innerHeight;
      const nearBottom =
        scrollBottom >= document.documentElement.scrollHeight - 96;
      const color = (nearBottom ? bottomColor : topColor) || topColor || bottomColor;

      if (!color) return;
      if (html.style.backgroundColor !== color) html.style.backgroundColor = color;
      if (body.style.backgroundColor !== color) body.style.backgroundColor = color;
      setThemeColor(color);
    };

    const sync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("orientationchange", sync);
    lenis?.on("scroll", sync);

    const observer = new MutationObserver(sync);
    observer.observe(body, {
      attributes: true,
      attributeFilter: ["style"],
      childList: true,
      subtree: true,
    });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("orientationchange", sync);
      lenis?.off("scroll", sync);
      observer.disconnect();
    };
  }, [pathname, lenis]);

  return null;
}
