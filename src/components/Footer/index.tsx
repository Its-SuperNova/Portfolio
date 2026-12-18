"use client";

import { useCallback, useLayoutEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import Link from "next/link";
import SplitText from "@/components/SplitText";
import styles from "./style.module.scss";

const EMAIL = "its.ashwin.23@gmail.com";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function fitNameToWidth(container: HTMLElement, scaleEl: HTMLElement) {
  const maxWidth = container.clientWidth;
  if (maxWidth <= 0) return;

  let lo = 8;
  let hi = 720;

  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    scaleEl.style.fontSize = `${mid}px`;
    if (scaleEl.scrollWidth <= maxWidth - 4) lo = mid;
    else hi = mid - 1;
  }

  scaleEl.style.fontSize = `${lo}px`;
}

export default function Footer() {
  const lenis = useLenis();
  const brandRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const ruleDelayRef = useRef<gsap.core.Tween | null>(null);
  const year = new Date().getFullYear();

  const fitName = useCallback(() => {
    const brand = brandRef.current;
    const scale = scaleRef.current;
    if (!brand || !scale) return;
    fitNameToWidth(brand, scale);
  }, []);

  useLayoutEffect(() => {
    const brand = brandRef.current;
    if (!brand) return;

    let cancelled = false;

    const fit = () => {
      if (!cancelled) fitName();
    };

    fit();
    void document.fonts?.ready.then(fit);

    const ro = new ResizeObserver(fit);
    ro.observe(brand);

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [fitName]);

  const resetRule = useCallback(() => {
    ruleDelayRef.current?.kill();
    ruleDelayRef.current = null;
    const rule = ruleRef.current;
    if (!rule) return;
    gsap.killTweensOf(rule);
    gsap.set(rule, { width: "0%" });
  }, []);

  const drawRule = useCallback(() => {
    const rule = ruleRef.current;
    if (!rule) return;
    gsap.killTweensOf(rule);
    gsap.to(rule, {
      width: "100%",
      duration: 1.35,
      ease: "power3.out",
      overwrite: true,
    });
  }, []);

  const onLettersDone = useCallback(() => {
    fitName();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(ruleRef.current, { width: "100%" });
      return;
    }
    ruleDelayRef.current?.kill();
    ruleDelayRef.current = gsap.delayedCall(0, drawRule);
  }, [fitName, drawRule]);

  useGSAP(
    () => {
      const rule = ruleRef.current;
      const name = brandRef.current;
      if (!rule || !name) return;

      gsap.set(rule, { width: "0%" });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(rule, { width: "100%" });
        return;
      }

      const st = ScrollTrigger.create({
        trigger: name,
        start: "top 92%",
        end: "bottom top",
        onLeave: resetRule,
        onLeaveBack: resetRule,
      });

      return () => {
        ruleDelayRef.current?.kill();
        st.kill();
      };
    },
    { dependencies: [resetRule] },
  );

  const backToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.panel}>
          <div className={styles.panelMain}>
            <p className={styles.panelLead}>Have a project or opportunity in mind?</p>
            <div className={styles.emailRow}>
              <a className={styles.email} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <a
                className={styles.emailBtn}
                href={`mailto:${EMAIL}`}
                aria-label="Email Ashwin"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
            <div className={styles.status}>
              <span className={styles.available}>
                <span className={styles.statusDot} />
                Open to full-time opportunities
              </span>
              <span className={styles.statusLine} aria-hidden="true" />
              <span className={styles.worldwide}>
                Available for freelance projects worldwide.
              </span>
            </div>
          </div>

          <div className={styles.panelNav}>
            <div className={styles.col}>
              <p className={styles.colTitle}>Site</p>
              <Link href="/works">Works</Link>
              <Link href="/skills">Skills</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className={styles.col}>
              <p className={styles.colTitle}>Services</p>
              <Link href="/skills">Web design</Link>
              <Link href="/skills">Development</Link>
              <Link href="/works">E-commerce</Link>
              <Link href="/skills">UI/UX</Link>
            </div>
            <div className={styles.col}>
              <p className={styles.colTitle}>Follow</p>
              <a
                href="https://linkedin.com/in/ashwin-chandrasekar"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://www.behance.net/ashhhh"
                target="_blank"
                rel="noopener noreferrer"
              >
                Behance
              </a>
              <a
                href="https://dribbble.com/ashhhh"
                target="_blank"
                rel="noopener noreferrer"
              >
                Dribbble
              </a>
              <a
                href="https://www.figma.com/@ashhhh"
                target="_blank"
                rel="noopener noreferrer"
              >
                Figma
              </a>
              <a
                href="https://instagram.com/ashhhh"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://github.com/Its-SuperNova"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
        <div ref={brandRef} className={styles.brand}>
          <div ref={scaleRef} className={styles.nameScale}>
            <SplitText
              text="Ashwin"
              tag="p"
              className={styles.name}
              effect="rise"
              from={{ y: "110%" }}
              to={{ y: 0 }}
              splitType="chars"
              trigger="view"
              once={false}
              viewTarget="#site-footer"
              staggerFrom="start"
              delay={55}
              duration={1.1}
              textAlign="left"
              threshold={0.12}
              rootMargin="-90px"
              hoverEffect="none"
              onLetterAnimationComplete={onLettersDone}
            />
          </div>
        </div>
        <span ref={ruleRef} className={styles.rule} aria-hidden="true" />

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