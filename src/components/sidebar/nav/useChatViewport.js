import { useEffect } from "react";

const MOBILE_QUERY = "(max-width: 768px)";

function isMobileViewport() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

/**
 * CSS viewport units do not track the iOS keyboard. Size the panel from
 * visualViewport so the composer stays in the visible area, without React
 * state updates on every resize/scroll.
 */
export function useChatViewport(menuRef) {
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return undefined;

    const root = document.documentElement;
    let frame = 0;

    const clearInlineViewport = () => {
      menu.style.top = "";
      menu.style.height = "";
      menu.style.left = "";
      menu.style.right = "";
      menu.style.width = "";
      root.style.removeProperty("--ashwin-vv-top");
      root.style.removeProperty("--ashwin-vv-height");
    };

    const apply = () => {
      frame = 0;
      if (!isMobileViewport()) {
        clearInlineViewport();
        return;
      }

      const viewport = window.visualViewport;
      const height = Math.round(viewport?.height ?? window.innerHeight);
      const offsetTop = Math.round(viewport?.offsetTop ?? 0);

      menu.style.top = `${offsetTop}px`;
      menu.style.height = `${height}px`;
      menu.style.left = "0px";
      menu.style.right = "0px";
      menu.style.width = "100%";
      root.style.setProperty("--ashwin-vv-top", `${offsetTop}px`);
      root.style.setProperty("--ashwin-vv-height", `${height}px`);
    };

    const sync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(apply);
    };

    apply();
    window.visualViewport?.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    window.addEventListener("orientationchange", sync);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.visualViewport?.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("orientationchange", sync);
      clearInlineViewport();
    };
  }, [menuRef]);
}
