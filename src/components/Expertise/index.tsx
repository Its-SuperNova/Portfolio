"use client";
import { useEffect, useRef, type ComponentType } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandingIllustration from "./illustrations/BrandingIllustration";
import DesignIllustration from "./illustrations/DesignIllustration";
import DevelopmentIllustration from "./illustrations/DevelopmentIllustration";
import styles from "./style.module.scss";

type Area = {
  title: string;
  text: string;
  color: string;
  Illustration?: ComponentType;
};

const AREAS: Area[] = [
  {
    title: "Development",
    text: "Frontend, full-stack applications, APIs, and database development.",
    color: "#E4E5FF",
    Illustration: DevelopmentIllustration,
  },
  {
    title: "Product Design",
    text: "UX research, wireframing, UI/UX design, and prototyping.",
    color: "#D3FAE7",
    Illustration: DesignIllustration,
  },
  {
    title: "Branding & Identity",
    text: "Logo design, visual identity, typography, and brand systems.",
    color: "#c0f4fc",
    Illustration: BrandingIllustration,
  },
];

gsap.registerPlugin(ScrollTrigger);

/** How far each illustration drifts against the scroll, as a percentage of its card's height. */
const PARALLAX = 7;

const cardReveal: Variants = {
  initial: { opacity: 0, y: 40 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.12 * i, ease: [0.76, 0, 0.24, 1] },
  }),
};

export default function Expertise() {
  const section = useRef<HTMLElement>(null);
  const isInView = useInView(section, { once: true, amount: 0.2 });

  // Each illustration trails its card while the page scrolls, scrubbed to the scroll position.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      section.current?.querySelectorAll<HTMLElement>(`.${styles.parallax}`).forEach((layer) => {
        gsap.fromTo(
          layer,
          { yPercent: -PARALLAX },
          {
            yPercent: PARALLAX,
            ease: "none",
            scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className={styles.expertise}>
      <h2 className={styles.heading}>Areas of Expertise</h2>
      <div className={styles.grid}>
        {AREAS.map((area, index) => (
          <motion.article
            key={area.title}
            className={styles.card}
            variants={cardReveal}
            custom={index}
            initial="initial"
            animate={isInView ? "open" : "initial"}
          >
            <div className={styles.visual} style={{ backgroundColor: area.color }}>
              {area.Illustration && (
                <div className={styles.parallax}>
                  <area.Illustration />
                </div>
              )}
            </div>
            <div className={styles.content}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
