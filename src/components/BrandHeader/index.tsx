"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import Link from "next/link";
import { slideUp } from "../Landing/animation";
import { useLenis } from "lenis/react";
import { useFooterInView } from "../hooks/useFooterInView";
import styles from "./style.module.scss";

const HERO_FACE_LOGOS = [
  "/images/ashhh-logos/Ashwin.webp",
  "/images/ashhh-logos/artist.webp",
  "/images/ashhh-logos/cap.webp",
  "/images/ashhh-logos/glass.webp",
  "/images/ashhh-logos/ashwin-music.webp",
] as const;

const LOGO_CYCLE_MS = 3500;

type BrandHeaderProps = {
  entrance?: boolean;
  active?: boolean;
  inverted?: boolean;
};

const BrandHeader: React.FC<BrandHeaderProps> = ({
  entrance = false,
  active = true,
  inverted = false,
}) => {
  const heroLogo = useRef<HTMLImageElement>(null);
  const [logoIndex, setLogoIndex] = useState(0);
  const isFirstLogoRender = useRef(true);
  const footerInView = useFooterInView();
  const lenis = useLenis();
  const [overLightSection, setOverLightSection] = useState(false);
  const [footerBehindHeader, setFooterBehindHeader] = useState(false);

  useEffect(() => {
    if (!inverted) {
      setOverLightSection(false);
      setFooterBehindHeader(false);
      return;
    }

    const update = () => {
      const contact = document.getElementById("site-contact");
      const footer = document.getElementById("site-footer");
      if (!contact) {
        setOverLightSection(false);
      } else {
        const { top, bottom } = contact.getBoundingClientRect();
        setOverLightSection(top < 88 && bottom > 48);
      }
      if (!footer) {
        setFooterBehindHeader(false);
      } else {
        setFooterBehindHeader(footer.getBoundingClientRect().top < 88);
      }
    };

    update();

    const contact = document.getElementById("site-contact");
    const observer = contact
      ? new IntersectionObserver(() => update(), {
          threshold: [0, 0.01, 0.1, 0.25, 0.5, 1],
        })
      : null;
    if (contact && observer) observer.observe(contact);

    lenis?.on("scroll", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      observer?.disconnect();
      lenis?.off("scroll", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [inverted, lenis]);

  useEffect(() => {
    HERO_FACE_LOGOS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (!active) return;

    const interval = window.setInterval(() => {
      setLogoIndex((current) => (current + 1) % HERO_FACE_LOGOS.length);
    }, LOGO_CYCLE_MS);

    return () => window.clearInterval(interval);
  }, [active]);

  useLayoutEffect(() => {
    const el = heroLogo.current;
    if (!el || typeof window === "undefined") return;

    if (isFirstLogoRender.current) {
      isFirstLogoRender.current = false;
      gsap.set(el, { opacity: 1, scale: 1 });
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      gsap.set(el, { opacity: 1, scale: 1 });
      return;
    }

    const tween = gsap.fromTo(
      el,
      { opacity: 0, scale: 0.88 },
      { opacity: 1, scale: 1, duration: 0.55, ease: "power2.out" }
    );

    return () => {
      tween.kill();
    };
  }, [logoIndex]);

  return (
    <motion.div
      className={`${styles.heroBrand} ${
        inverted
          ? footerBehindHeader || !overLightSection
            ? styles.onFooter
            : ""
          : footerInView
            ? styles.onFooter
            : ""
      }`}
      variants={entrance ? slideUp : undefined}
      initial={entrance ? "initial" : false}
      animate={entrance ? "enter" : undefined}
    >
      <Link href="/" className={styles.link} aria-label="Ashwin, home">
        <div className={styles.heroLogoWrap}>
          <img
            ref={heroLogo}
            className={styles.heroLogo}
            src={HERO_FACE_LOGOS[logoIndex]}
            alt=""
          />
        </div>
        <img
          className={styles.heroName}
          src="/images/logos/ashwin-name.webp"
          alt="ashwin"
        />
      </Link>
    </motion.div>
  );
};

export default BrandHeader;
