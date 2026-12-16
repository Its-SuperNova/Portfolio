"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Inter_Tight } from "next/font/google";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import type { JourneyEntry, JourneyYear } from "../data/journey";

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400"] });

const PRIMARY_RED = "#AC0302";
const EASE = [0.22, 1, 0.36, 1] as const;
const ACTIVATION_MARGIN = "0px 0px -30% 0px";
const REVEAL_FALLBACK = "motion-reduce:!transform-none motion-reduce:!opacity-100";

const CompanyMark = ({ company, logo }: { company: string; logo?: string }) =>
  logo ? (
    <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10">
      <Image src={logo} alt="" fill sizes="28px" className="object-cover" />
    </span>
  ) : (
    <span
      aria-hidden
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black text-[12px] font-semibold text-white"
    >
      {company.charAt(0)}
    </span>
  );

const EntryMeta = ({ entry }: { entry: JourneyEntry }) => {
  const details = [entry.period, entry.workMode].filter(Boolean);
  if (!entry.company && details.length === 0) return null;

  const itemClass =
    "relative flex min-h-7 items-center pl-6 before:absolute before:left-[9px] before:text-black/25 before:content-['•']";

  return (
    <div className="overflow-hidden">
      <ul className="-ml-6 flex flex-wrap gap-y-2 text-[14px] text-black/50 md:text-[15px]">
        {entry.company && (
          <li className={`${itemClass} gap-2 text-black/80`}>
            <CompanyMark company={entry.company} logo={entry.logo} />
            {entry.company}
          </li>
        )}
        {details.map((detail) => (
          <li key={detail} className={itemClass}>
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Entry = ({
  entry,
  showMarker,
  reduceMotion,
}: {
  entry: JourneyEntry;
  showMarker: boolean;
  reduceMotion: boolean;
}) => (
  <motion.article
    className={`relative flex flex-col gap-4 ${REVEAL_FALLBACK}`}
    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    transition={{ duration: 0.7, ease: EASE }}
  >
    {showMarker && (
      <span
        aria-hidden
        className="absolute -left-[30px] top-[11px] z-10 h-[7px] w-[7px] -translate-x-1/2 rounded-full border bg-white lg:-left-[24px]"
        style={{ borderColor: PRIMARY_RED }}
      />
    )}
    <h4 className="text-[22px] leading-[1.2] text-black md:text-[26px]">
      {entry.title}
    </h4>
    <EntryMeta entry={entry} />
    <p className="text-[16px] leading-[1.7] text-black/65 md:text-[18px]">
      {entry.description}
    </p>
    {entry.image && (
      <div className="relative mt-2 aspect-video w-full max-w-[440px] overflow-hidden rounded-xl ring-1 ring-black/5">
        <Image
          src={entry.image.src}
          alt={entry.image.alt}
          fill
          sizes="(min-width: 768px) 440px, 100vw"
          className="object-cover"
        />
      </div>
    )}
  </motion.article>
);

const YearGroup = ({
  group,
  reduceMotion,
}: {
  group: JourneyYear;
  reduceMotion: boolean;
}) => {
  const ref = useRef<HTMLLIElement>(null);
  const active = useInView(ref, { once: true, margin: ACTIVATION_MARGIN });
  const hasMultiple = group.entries.length > 1;

  return (
    <li
      ref={ref}
      className="relative grid grid-cols-[28px_1fr] gap-x-4 pb-20 last:pb-0 md:pb-24 lg:grid-cols-[150px_48px_1fr] lg:gap-x-0 lg:pb-32"
    >
      <div className="col-start-1 row-span-2 row-start-1 flex justify-center lg:col-start-2 lg:row-span-1">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <motion.span
            aria-hidden
            className="mt-[13px] block h-[14px] w-[14px] rounded-full border-2 md:mt-[17px] lg:mt-[21px]"
            initial={false}
            animate={{
              scale: active ? 1 : 0.7,
              backgroundColor: active ? PRIMARY_RED : "#ffffff",
              borderColor: active ? PRIMARY_RED : "rgba(0,0,0,0.2)",
              boxShadow: active
                ? "0 0 0 6px rgba(172,3,2,0.12)"
                : "0 0 0 6px rgba(255,255,255,1)",
            }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: EASE }}
          />
        </div>
      </div>

      <div className="col-start-2 row-start-1 mb-6 lg:col-start-1 lg:mb-0">
        <motion.h3
          className={`${interTight.className} ${REVEAL_FALLBACK} text-[40px] leading-none tracking-[-0.02em] transition-colors duration-700 md:text-[48px] lg:sticky lg:top-32 lg:text-right lg:text-[56px] ${active ? "text-black" : "text-black/20"
            }`}
          initial={reduceMotion ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="sr-only">{`${group.year}, ${group.category}`}</span>
          <span aria-hidden>{group.year}</span>
        </motion.h3>
      </div>

      <div className="col-start-2 row-start-2 flex min-w-0 flex-col gap-12 lg:col-start-3 lg:row-start-1 lg:pt-1">
        <p
          aria-hidden
          className="-mb-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-black/45"
        >
          {group.category}
        </p>
        {group.entries.map((entry) => (
          <Entry
            key={entry.title}
            entry={entry}
            showMarker={hasMultiple}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </li>
  );
};

const JourneyTimeline = ({ items }: { items: JourneyYear[] }) => {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 70%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute bottom-0 left-[14px] top-3 w-px bg-black/10 lg:left-[174px]"
      >
        <motion.div
          className="absolute inset-0 origin-top"
          style={{
            backgroundColor: PRIMARY_RED,
            scaleY: reduceMotion ? scrollYProgress : smoothProgress,
          }}
        />
      </div>
      <ol ref={listRef} className="relative">
        {items.map((group) => (
          <YearGroup
            key={group.year}
            group={group}
            reduceMotion={reduceMotion}
          />
        ))}
      </ol>
    </div>
  );
};

export default JourneyTimeline;
