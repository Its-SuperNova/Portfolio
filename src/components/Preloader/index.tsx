"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { dmSans, kaushanScript as kaushan, pixelifySans as pixelify } from "@/fonts";
import StrokeText from "@/components/ui/StrokeText";
import styles from "./style.module.scss";
import { motion } from "framer-motion";
import { slideUp } from "./anim";

const SHUFFLE_GLYPHS = "acenosuvxz*+?";
const SHUFFLE_STEP_S = 0.06;
const LETTER_RISE_S = 1.1;
const LETTER_STAGGER_S = 0.055;
const NAME_LETTER_COUNT = 7;
const PEACE_DELAY_S = 2.4;
const PEACE_SLIDE_S = 0.55;
const PROGRESS_TAIL_S = 0.4;
const PROGRESS_DURATION_S =
  LETTER_RISE_S +
  LETTER_STAGGER_S * (NAME_LETTER_COUNT - 1) +
  PEACE_DELAY_S +
  PEACE_SLIDE_S +
  PROGRESS_TAIL_S;

const words = ["Ashh’s"];

// Sizes the name from a hidden copy already set in its final fonts, so the
// visible name keeps one size while its letters change face.
function readSafeAreaInset(edge: "top" | "bottom") {
  const probe = document.createElement("div");
  probe.style.cssText = `position:fixed;left:0;${edge}:0;width:0;height:0;padding-${edge}:env(safe-area-inset-${edge}, 0px);visibility:hidden;pointer-events:none;`;
  document.body.appendChild(probe);
  const inset =
    parseFloat(getComputedStyle(probe).getPropertyValue(`padding-${edge}`)) || 0;
  probe.remove();
  return inset;
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 768px)").matches;
}

function visibleViewportBottom() {
  const visual = window.visualViewport;
  const visualBottom = visual ? visual.offsetTop + visual.height : 0;
  return Math.max(
    window.innerHeight,
    document.documentElement.clientHeight,
    visualBottom
  );
}

// Stretch the animated surface to the visible viewport bottom and the
// bottom safe area when CSS viewport units fall short.
function coverViewport(intro: HTMLElement) {
  // Exit animates `top`, so only measure coverage while the layer is at rest.
  if (parseFloat(intro.style.top || "0") < -1) return;
  const rect = intro.getBoundingClientRect();
  const safeBottom = isMobileViewport() ? readSafeAreaInset("bottom") : 0;
  const needed = Math.ceil(visibleViewportBottom() + safeBottom - rect.top);
  if (needed > intro.offsetHeight) {
    intro.style.minHeight = `${needed}px`;
  }
}

// Distance from the preloader's current bottom edge to the physical top of
// the screen, including the iOS status-bar / Dynamic Island safe area.
function measureExitTravel(intro: HTMLElement) {
  const rect = intro.getBoundingClientRect();
  const safeTop = isMobileViewport() ? readSafeAreaInset("top") : 0;
  const viewportTop = window.visualViewport?.offsetTop ?? 0;
  const physicalTop = Math.min(0, viewportTop, rect.top, -safeTop);
  return Math.max(0, Math.ceil(rect.bottom - physicalTop));
}

function measureInkWidth(el: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(el);
  return range.getBoundingClientRect().width;
}

function fitNameToWidth(
  sizer: HTMLElement,
  label: HTMLElement,
  maxWidth: number
) {
  if (maxWidth <= 0) return;

  let lo = 16;
  let hi = 1400;

  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    sizer.style.fontSize = `${mid}px`;
    if (measureInkWidth(sizer) <= maxWidth) lo = mid;
    else hi = mid - 1;
  }

  sizer.style.fontSize = `${lo}px`;
  label.style.fontSize = `${lo}px`;
}

function PortfolioLockup({ compact = false }: { compact?: boolean }) {
  const slotRef = useRef<HTMLSpanElement>(null);
  const peaceRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const slot = slotRef.current;
      const peace = peaceRef.current;
      if (!slot || !peace) return;

      gsap.set(slot, { width: 0 });
      gsap.set(peace, { xPercent: 100 });

      gsap
        .timeline({ delay: PEACE_DELAY_S })
        .to(slot, { width: 34, duration: PEACE_SLIDE_S, ease: "power3.out" })
        .to(peace, { xPercent: 0, duration: PEACE_SLIDE_S, ease: "power3.out" }, "<");
    },
    { scope: slotRef }
  );

  return (
    <div className={styles.portfolio}>
      <StrokeText
        text="Portfolio"
        strokeColor="#ffffff"
        fillColor="#ffffff"
        strokeStyle="solid"
        strokeWidth={1.4}
        dashLength={10}
        drawDuration={1.6}
        fillDelay={0.2}
        stagger={0.05}
        ease="power2.out"
        trigger="mount"
        fillMode="wipe"
        wipeFrom="left"
        fontSize={compact ? 26 : 36}
        fontWeight={800}
        letterSpacing={-1}
        marching={false}
        hoverRedraw={false}
        shadow={false}
        className="w-auto shrink-0"
        shadowColor="#ffffff"
        fontFamily="inherit"
        reverse={false}
      />
      <span ref={slotRef} className={styles.peaceSlot}>
        <img
          ref={peaceRef}
          className={styles.peace}
          src="/images/preloader/peace.png"
          alt=""
        />
      </span>
    </div>
  );
}

const Introduction: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const [index, setIndex] = useState<number>(0);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const sizerRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [dimension, setDimension] = useState<{ width: number; height: number }>(
    {
      width: 0,
      height: 0,
    }
  );
  const [exitTravel, setExitTravel] = useState(0);

  useLayoutEffect(() => {
    const intro = introRef.current;
    if (!intro) return;

    const measure = () => {
      coverViewport(intro);
      setDimension({
        width: intro.offsetWidth || window.innerWidth,
        height: intro.offsetHeight || window.innerHeight,
      });
      setExitTravel(measureExitTravel(intro));
    };

    measure();
    window.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
    };
  }, []);

  useLayoutEffect(() => {
    const intro = introRef.current;
    const label = labelRef.current;
    const sizer = sizerRef.current;
    if (!intro || !label || !sizer || dimension.width === 0) return;

    const fit = () => fitNameToWidth(sizer, label, intro.clientWidth * 0.6);
    fit();
    void document.fonts?.ready.then(fit);

    const ro = new ResizeObserver(fit);
    ro.observe(intro);
    return () => ro.disconnect();
  }, [dimension.width, index]);

  useGSAP(
    () => {
      const label = labelRef.current;
      if (!label || dimension.width === 0) return;

      const letters = label.querySelectorAll(`.${styles.charInner}`);
      const hEl = label.querySelector<HTMLElement>("[data-slot='h']");
      const sEl = label.querySelector<HTMLElement>("[data-slot='s']");
      const starEl = label.querySelector<HTMLElement>("[data-slot='star']");
      const smileyEl = label.querySelector<HTMLElement>("[data-slot='smiley']");
      const sText = sEl?.firstChild;
      if (!hEl || !sEl || !sText) return;

      const scriptClasses = [styles.scriptH, kaushan.className];
      const pixelClasses = [styles.pixelS, pixelify.className];

      // s: cycles through glyphs, then lands in the pixel face.
      const shuffleS = () => {
        const progress = { t: 0 };
        let lastStep = -1;
        const duration = 1.1;
        return gsap.to(progress, {
          t: 1,
          duration,
          ease: "none",
          onUpdate: () => {
            const step = Math.floor((progress.t * duration) / SHUFFLE_STEP_S);
            if (step === lastStep) return;
            lastStep = step;
            sText.nodeValue =
              SHUFFLE_GLYPHS[Math.floor(Math.random() * SHUFFLE_GLYPHS.length)];
          },
          onComplete: () => {
            sText.nodeValue = "s";
            sEl.classList.add(...pixelClasses);
          },
        });
      };

      // h: turns edge-on, swaps face while hidden, springs back as script,
      // then eases left to close the extra sidebearing the script face adds.
      const hChar = hEl.parentElement?.parentElement as HTMLElement;
      const prevChar = hChar?.previousElementSibling as HTMLElement | null;

      const inkBox = (el: HTMLElement) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return range.getBoundingClientRect();
      };

      const flipH = () =>
        gsap
          .timeline()
          .set(hEl, { transformOrigin: "50% 50%", transformPerspective: 800 })
          .to(hEl, { rotationY: 90, duration: 0.4, ease: "power2.in" })
          .call(() => {
            hEl.classList.add(...scriptClasses);
          })
          .fromTo(
            hEl,
            { rotationY: -90 },
            {
              rotationY: 0,
              duration: 0.8,
              ease: "back.out(2)",
              immediateRender: false,
            }
          )
          .to(hChar, {
            duration: 0.55,
            ease: "power3.out",
            marginLeft: () => {
              if (!prevChar) return 0;
              const extra = inkBox(hEl).left - inkBox(prevChar).right;
              const fontSize = parseFloat(getComputedStyle(label).fontSize) || 1;
              return Math.min(0, fontSize * -0.04 - extra);
            },
          });

      const fill = progressRef.current;
      const displayed = { t: 0 };
      const applyProgress = () => {
        const pct = Math.min(displayed.t, 1) * 100;
        const rounded = Math.round(pct);
        if (fill) fill.style.width = `${pct}%`;
        if (countRef.current) countRef.current.textContent = String(rounded);
        progressBarRef.current?.setAttribute("aria-valuenow", String(rounded));
      };
      applyProgress();
      const progressTween = gsap.to(displayed, {
        t: 1,
        duration: PROGRESS_DURATION_S,
        ease: "power2.inOut",
        onUpdate: applyProgress,
        onComplete: () => {
          const intro = introRef.current;
          if (intro) {
            flushSync(() => {
              coverViewport(intro);
              setDimension({
                width: intro.offsetWidth || window.innerWidth,
                height: intro.offsetHeight || window.innerHeight,
              });
              setExitTravel(measureExitTravel(intro));
            });
          }
          onClose?.();
        },
      });

      const timeline = gsap.timeline();
      if (starEl) gsap.set(starEl, { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
      if (smileyEl) gsap.set(smileyEl, { y: "120%", opacity: 0 });
      timeline.fromTo(
        letters,
        { y: "110%" },
        {
          y: 0,
          duration: LETTER_RISE_S,
          ease: "power3.out",
          stagger: LETTER_STAGGER_S,
          onComplete: () => {
            label.querySelectorAll(`.${styles.charClip}`).forEach((char) => {
              (char as HTMLElement).style.clipPath = "none";
            });
          },
        }
      );
      timeline.addLabel("afterSlide");
      timeline.call(() => setShowPortfolio(true), undefined, "afterSlide");
      timeline.add(flipH(), "afterSlide-=0.25");
      timeline.add(shuffleS(), "<");
      if (starEl) {
        timeline.fromTo(
          starEl,
          { scale: 0.35, opacity: 0 },
          { scale: 1, duration: 0.6, ease: "back.out(2.4)" },
          "afterSlide"
        );
        timeline.to(
          starEl,
          { opacity: 1, duration: 0.35, ease: "power2.out" },
          "afterSlide"
        );
      }
      if (smileyEl) {
        timeline.fromTo(
          smileyEl,
          { y: "120%", opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          "afterSlide"
        );
      }

      return () => {
        progressTween.kill();
        timeline.kill();
      };
    },
    { dependencies: [dimension.width, onClose], scope: labelRef }
  );

  useEffect(() => {
    if (index === words.length - 1) return;

    const timeout = setTimeout(
      () => {
        setIndex(index + 1);
      },
      index === 0 ? 1000 : 150
    );

    return () => clearTimeout(timeout);
  }, [index]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
    dimension.height
  } Q${dimension.width / 2} ${dimension.height + 300} 0 ${
    dimension.height
  }  L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
    dimension.height
  } Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height}  L0 0`;

  const curve = {
    initial: {
      d: initialPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
    },
  };

  // `landed` renders the name as it ends up: script h and pixel s.
  const renderName = (landed: boolean, withStar = false) => (
    <>
      {"Ash".split("").map((char, i) => (
        <span className={styles.char} key={`a-${i}`}>
          <span className={styles.charClip}>
            <span className={styles.charInner}>{char}</span>
          </span>
          {withStar && i === 0 && (
            <img
              data-slot="star"
              className={styles.star}
              src="/images/preloader/star.webp"
              alt=""
            />
          )}
          {withStar && i === 2 && (
            <img
              data-slot="smiley"
              className={styles.smiley}
              src="/images/preloader/smiley.png"
              alt=""
            />
          )}
        </span>
      ))}
      <span className={styles.char}>
        <span className={styles.charClip}>
          <span
            className={
              landed
                ? `${styles.charInner} ${styles.scriptH} ${kaushan.className}`
                : styles.charInner
            }
            data-slot={landed ? undefined : "h"}
          >
            h
          </span>
        </span>
      </span>
      {"h’".split("").map((char, i) => (
        <span className={styles.char} key={`b-${i}`}>
          <span className={styles.charClip}>
            <span className={styles.charInner}>{char}</span>
          </span>
        </span>
      ))}
      <span className={styles.char}>
        <span className={styles.charClip}>
          <span
            className={
              landed
                ? `${styles.charInner} ${styles.pixelS} ${pixelify.className}`
                : styles.charInner
            }
            data-slot={landed ? undefined : "s"}
          >
            s
          </span>
        </span>
      </span>
    </>
  );

  return (
    <motion.div
      custom={exitTravel || dimension.height || 0}
      variants={slideUp}
      initial="initial"
      exit="exit"
      className={`${styles.introduction} ${dmSans.className}`}
      data-preloader=""
      ref={introRef}
    >
      {dimension.width > 0 && (
        <>
          <div className={styles.progressCluster}>
            <span
              ref={(node) => {
                countRef.current = node;
                if (node && node.textContent === "") node.textContent = "0";
              }}
              className={styles.progressCount}
            />
            <div
              ref={(node) => {
                progressBarRef.current = node;
                if (node && !node.hasAttribute("aria-valuenow")) {
                  node.setAttribute("aria-valuenow", "0");
                }
              }}
              className={styles.progress}
              role="progressbar"
              aria-label="Loading"
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span ref={progressRef} className={styles.progressFill} />
            </div>
          </div>
          <motion.p ref={labelRef} animate="enter">
            {renderName(false, true)}
          </motion.p>
          <p ref={sizerRef} className={styles.sizer} aria-hidden="true">
            {renderName(true)}
          </p>
          {showPortfolio && (
            <PortfolioLockup compact={dimension.width < 768} />
          )}
          <svg className={styles.curve} overflow="visible">
            <motion.path variants={curve} initial="initial" exit="exit" />
          </svg>
        </>
      )}
    </motion.div>
  );
};

export default Introduction;
