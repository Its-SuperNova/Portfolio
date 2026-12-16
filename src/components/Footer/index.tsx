"use client";

import { useLayoutEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import styles from "./style.module.scss";

function fitNameToWidth(
  container: HTMLElement,
  nameEl: HTMLElement,
) {
  const maxWidth = container.clientWidth;
  if (maxWidth <= 0) return;

  let lo = 8;
  let hi = 720;

  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    nameEl.style.fontSize = `${mid}px`;
    if (nameEl.scrollWidth <= maxWidth) lo = mid;
    else hi = mid - 1;
  }

  nameEl.style.fontSize = `${lo}px`;
}

export default function Footer() {
  const lenis = useLenis();
  const brandRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const year = new Date().getFullYear();

  useLayoutEffect(() => {
    const brand = brandRef.current;
    const name = nameRef.current;
    if (!brand || !name) return;

    let cancelled = false;

    const fit = () => {
      if (cancelled) return;
      fitNameToWidth(brand, name);
    };

    fit();
    void document.fonts?.ready.then(fit);

    const ro = new ResizeObserver(fit);
    ro.observe(brand);

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, []);

  const backToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={styles.inner}>
        <div ref={brandRef} className={styles.brand}>
          <p ref={nameRef} className={styles.name}>
            Ashwin
          </p>
        </div>

        <div className={styles.bar}>
          <p className={styles.copy}>
            © {year} Ashwin Chandrasekar. Website and UI/UX design.
          </p>
          <span className={styles.dot} aria-hidden="true" />
          <nav className={styles.links}>
            <button type="button" onClick={backToTop}>
              Back to top ↑
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}