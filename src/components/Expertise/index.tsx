"use client";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import BrandingIllustration from "./illustrations/BrandingIllustration";
import DesignIllustration from "./illustrations/DesignIllustration";
import DevelopmentIllustration from "./illustrations/DevelopmentIllustration";
import DispatchIllustration from "./illustrations/DispatchIllustration";
import styles from "./style.module.scss";

type Area = {
  title: string;
  text: string;
  color: string;
  tag?: string;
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
    title: "AI Engineering",
    text: "LLMs, RAG systems, AI agents, and AI-powered workflows.",
    color: "#FDE8D8",
    tag: "Currently Learning",
    Illustration: DispatchIllustration,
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
const DESKTOP_VISIBLE = 3;
const MOBILE_QUERY = "(max-width: 768px)";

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
  const [page, setPage] = useState(0);
  const [visible, setVisible] = useState(DESKTOP_VISIBLE);
  const parallaxTriggers = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const sync = () => setVisible(mq.matches ? 1 : DESKTOP_VISIBLE);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const maxPage = Math.max(0, AREAS.length - visible);

  useEffect(() => {
    setPage((current) => Math.min(current, maxPage));
  }, [maxPage]);

  // Each illustration trails its card while the page scrolls, scrubbed to the scroll position.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const created: ScrollTrigger[] = [];
      section.current?.querySelectorAll<HTMLElement>(`.${styles.parallax}`).forEach((layer) => {
        const tween = gsap.fromTo(
          layer,
          { yPercent: -PARALLAX },
          {
            yPercent: PARALLAX,
            ease: "none",
            scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        if (tween.scrollTrigger) created.push(tween.scrollTrigger);
      });
      parallaxTriggers.current = created;
      return () => {
        created.forEach((trigger) => trigger.kill());
        parallaxTriggers.current = [];
      };
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      parallaxTriggers.current.forEach((trigger) => trigger.refresh());
    }, 600);
    return () => window.clearTimeout(id);
  }, [page]);

  return (
    <section ref={section} className={styles.expertise}>
      <div className={styles.header}>
        <h2 className={styles.heading}>Areas of Expertise</h2>
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Previous expertise"
            disabled={page <= 0}
            onClick={() => setPage((current) => Math.max(0, current - 1))}
          >
            <IoChevronBack aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Next expertise"
            disabled={page >= maxPage}
            onClick={() => setPage((current) => Math.min(maxPage, current + 1))}
          >
            <IoChevronForward aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ ["--step" as string]: page }}
        >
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
                <div className={styles.titleRow}>
                  <h3>{area.title}</h3>
                  {area.tag && <span className={styles.tag}>{area.tag}</span>}
                </div>
                <p>{area.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
