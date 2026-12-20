"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { corinthia, pixelifySans } from "@/fonts";
import { PAGE_INTRO } from "../data/skills";
import styles from "./hero.module.css";

const fadeIn = {
  initial: { opacity: 0, filter: "blur(10px)", y: -50 },
  animate: { opacity: 1, filter: "blur(0px)", y: 0 },
};

function HeadingWord({
  delay,
  children,
  className,
}: {
  delay: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.span
      className={className ? `${styles.word} ${className}` : styles.word}
      initial={fadeIn.initial}
      animate={fadeIn.animate}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.span>
  );
}

function HeartCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 16.85c-.2 0-4.55-2.72-4.55-5.7 0-1.52 1.18-2.72 2.68-2.72.86 0 1.58.4 1.87 1.05.29-.65 1.01-1.05 1.87-1.05 1.5 0 2.68 1.2 2.68 2.72 0 2.98-4.35 5.7-4.55 5.7z" />
    </svg>
  );
}

function ArrowCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" />
      <path d="M7.2 12h9.1" />
      <path d="M13.15 8.35 16.8 12l-3.65 3.65" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" />
      <ellipse cx="12" cy="12" rx="3.7" ry="9.25" />
      <path d="M2.75 12h18.5" />
      <path d="M4.35 7.35h15.3" />
      <path d="M4.35 16.65h15.3" />
    </svg>
  );
}

const Hero = () => {
  return (
    <div
      className={`${styles.hero} flex w-full flex-col items-center justify-center px-4 pb-8 pt-28 sm:pb-10 sm:pt-36 md:pb-12`}
    >
      <p className={styles.heading} aria-label={PAGE_INTRO.heading}>
        <HeadingWord delay={0}>
          <span className={`${styles.scriptT} ${corinthia.className}`}>T</span>
          hing
          <span className={`${styles.pixelLetter} ${pixelifySans.className}`}>
            s
          </span>
        </HeadingWord>
        <HeadingWord delay={0.15}>I</HeadingWord>
        <HeadingWord delay={0.3}>build</HeadingWord>
        <motion.span
          className={styles.pointerWrap}
          initial={fadeIn.initial}
          animate={fadeIn.animate}
          transition={{
            duration: 0.5,
            delay: 0.45,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          aria-hidden="true"
        >
          <Image
            src="/images/orange-pointer.png"
            alt=""
            width={1262}
            height={1246}
            className={styles.pointer}
            priority
          />
        </motion.span>
        <HeadingWord delay={0.6} className={styles.withWord}>
          wi
          <span className={`${styles.pixelLetter} ${pixelifySans.className}`}>
            t
          </span>
          <span className={styles.hWrap}>
            h
            <span className={styles.withIcons} aria-hidden="true">
              <HeartCircleIcon />
              <ArrowCircleIcon />
              <GlobeIcon />
            </span>
          </span>
          .
        </HeadingWord>
      </p>
      <p
        className={`${styles.heroCopy} mt-6 max-w-[640px] text-center text-base font-light leading-relaxed text-[#9ca3af] sm:text-lg`}
      >
        {PAGE_INTRO.description}
      </p>
    </div>
  );
};

export default Hero;
