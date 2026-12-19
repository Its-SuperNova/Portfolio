"use client";

import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const FOOTER_ID = "site-footer";
const BOTTOM_INSET_PX = 90;

const FooterInViewContext = createContext(false);

function isFooterInView(footer: HTMLElement) {
  const { top, bottom } = footer.getBoundingClientRect();
  const vh = window.innerHeight;
  return top < vh - BOTTOM_INSET_PX && bottom > 0;
}

export function FooterInViewProvider({ children }: { children: ReactNode }) {
  const [inView, setInView] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    let footer: HTMLElement | null = null;
    let cancelled = false;
    let attempts = 0;
    let observer: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const update = () => {
      if (!footer) return;
      setInView(isFooterInView(footer));
    };

    const attach = () => {
      if (cancelled) return;
      footer = document.getElementById(FOOTER_ID);
      if (!footer) {
        attempts += 1;
        if (attempts < 60) requestAnimationFrame(attach);
        else setInView(false);
        return;
      }

      update();

      observer = new IntersectionObserver(() => update(), {
        threshold: [0, 0.01, 0.1, 0.25, 0.5, 1],
        rootMargin: `0px 0px -${BOTTOM_INSET_PX}px 0px`,
      });
      observer.observe(footer);

      resizeObserver = new ResizeObserver(() => update());
      resizeObserver.observe(footer);
      resizeObserver.observe(document.documentElement);
    };

    attach();

    return () => {
      cancelled = true;
      observer?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const footer = document.getElementById(FOOTER_ID);
    if (!footer) return;

    const update = () => setInView(isFooterInView(footer));

    if (lenis) {
      lenis.on("scroll", update);
      return () => {
        lenis.off("scroll", update);
      };
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname, lenis]);

  return (
    <FooterInViewContext.Provider value={inView}>
      {children}
    </FooterInViewContext.Provider>
  );
}

export function useFooterInView() {
  return useContext(FooterInViewContext);
}
