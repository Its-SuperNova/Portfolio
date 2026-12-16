"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import {
  BounceSidebar,
  type BounceSidebarItem,
} from "@/components/ui/bounce-sidebar";
import ProximitySidebar, {
  type ProximitySection,
} from "@/components/ui/proximity-sidebar";

const SCROLL_OFFSET = 128;

export type PageSubsection = {
  id: string;
  label: string;
  content: React.ReactNode;
};

export type PageSection = {
  id: string;
  label: string;
  eyebrow?: string;
  content: React.ReactNode;
  subsections?: PageSubsection[];
};

export type PageSectionGroup = {
  heading: string;
  sections: PageSection[];
};

export const Paragraph = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[17px] leading-[1.7] text-black/70 md:text-[19px]">
    {children}
  </p>
);

export const Chips = ({
  items,
  itemClassName = "",
}: {
  items: string[];
  itemClassName?: string;
}) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        key={item}
        className={`rounded-full border border-black/10 px-4 py-1.5 text-[14px] text-black/70 ${itemClassName}`}
      >
        {item}
      </li>
    ))}
  </ul>
);

type SectionedPageProps = {
  groups: PageSectionGroup[];
  navLabel: string;
  accentColor: string;
  header?: React.ReactNode;
};

const SectionedPage = ({
  groups,
  navLabel,
  accentColor,
  header,
}: SectionedPageProps) => {
  const lenis = useLenis();
  const [activeSection, setActiveSection] = useState(0);
  const [navHidden, setNavHidden] = useState(false);
  const isNavigating = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const sidebarItems: BounceSidebarItem[] = [];
  const targets: string[] = [];
  const sectionItemIndex: number[] = [];

  groups.forEach((group) => {
    sidebarItems.push({ label: group.heading, heading: true });
    group.sections.forEach((section) => {
      const subsections = section.subsections ?? [];
      sectionItemIndex.push(sidebarItems.length);
      sidebarItems.push(
        subsections.length
          ? { label: section.label, variant: "parent" }
          : section.label,
      );
      targets.push(section.id);
      subsections.forEach((sub) => {
        sectionItemIndex.push(sidebarItems.length);
        sidebarItems.push({ label: sub.label, variant: "nested" });
        targets.push(sub.id);
      });
    });
  });

  const sections = groups.flatMap((group) => group.sections);
  const proximitySections: ProximitySection[] = groups.flatMap((group) =>
    group.sections.flatMap((section, index) => [
      {
        id: section.id,
        label: section.label,
        kind: index === 0 ? ("subtitle" as const) : ("section" as const),
      },
      ...(section.subsections ?? []).map((sub) => ({
        id: sub.id,
        label: sub.label,
        kind: "body" as const,
      })),
    ]),
  );

  const sectionIds = targets.join("|");

  useEffect(() => {
    const ids = sectionIds.split("|");
    let frame = 0;

    const update = () => {
      frame = 0;

      const container = containerRef.current;
      setNavHidden(
        !!container &&
          container.getBoundingClientRect().bottom < window.innerHeight * 0.5,
      );

      if (isNavigating.current) return;

      const threshold = SCROLL_OFFSET + window.innerHeight * 0.2;
      let current = 0;
      ids.forEach((id, index) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) current = index;
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = ids.length - 1;

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sectionIds]);

  const scrollToSection = (sectionIndex: number) => {
    const el = document.getElementById(targets[sectionIndex]);
    if (!el) return;

    setActiveSection(sectionIndex);
    isNavigating.current = true;
    const release = () => {
      isNavigating.current = false;
    };

    if (lenis) {
      lenis.scrollTo(el, { offset: -SCROLL_OFFSET, onComplete: release });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
      window.setTimeout(release, 800);
    }
  };

  const navVisibility = navHidden
    ? "opacity-0 [&_*]:!pointer-events-none"
    : "opacity-100";

  return (
    <div
      ref={containerRef}
      className="mx-auto max-w-[1200px] px-[20px] pb-40 pt-32 md:pl-[200px] md:pr-[60px] md:pt-40 lg:pr-[200px]"
    >
      <aside
        className={`pointer-events-none fixed inset-y-0 left-0 z-40 hidden items-center px-8 py-32 transition-opacity duration-300 md:flex ${navVisibility}`}
      >
        <nav aria-label={navLabel} className="pointer-events-auto">
          <BounceSidebar
            items={sidebarItems}
            value={sectionItemIndex[activeSection]}
            onChange={(itemIndex) => {
              const sectionIndex = sectionItemIndex.indexOf(itemIndex);
              if (sectionIndex !== -1) scrollToSection(sectionIndex);
            }}
            dotColor={accentColor}
          />
        </nav>
      </aside>

      {header}

      <div className="flex flex-col gap-24 md:gap-32">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="flex scroll-mt-32 flex-col gap-6"
          >
            <h2
              id={`${section.id}-title`}
              className="text-[13px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: accentColor }}
            >
              {section.eyebrow ?? section.label}
            </h2>
            {section.content}
            {section.subsections?.length ? (
              <div className="mt-4 flex flex-col gap-4">
                {section.subsections.map((sub) => (
                  <div key={sub.id} id={sub.id} className="scroll-mt-32">
                    {sub.content}
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        ))}
      </div>

      <div
        className={`pointer-events-none fixed inset-y-0 right-0 z-40 hidden transition-opacity duration-300 lg:flex ${navVisibility}`}
      >
        <ProximitySidebar
          sections={proximitySections}
          side="right"
          className="[&>div]:pointer-events-auto"
        />
      </div>
    </div>
  );
};

export default SectionedPage;
