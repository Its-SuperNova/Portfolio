"use client";

import { motion } from "framer-motion";
import {
  CORE_EXPERTISE,
  DEVELOPER_TOOLS,
  PAGE_INTRO,
  TECHNICAL_TOOLKIT,
} from "../data/skills";
import CoreExpertiseCard from "./CoreExpertiseCard";
import Hero from "./hero";
import HeroStroke from "./HeroStroke";
import SectionHeading from "./SectionHeading";
import SkillCategoryCard from "./SkillCategoryCard";
import TechLogo from "./TechLogo";
import styles from "./skills.module.css";

export default function SkillsShowcase() {
  return (
    <>
      <section className={styles.introSection} aria-label={PAGE_INTRO.heading}>
        <HeroStroke />
        <Hero />
        <div className={styles.introInner}>
          <h2 className="sr-only">Core Expertise</h2>
          <div className={styles.coreGrid}>
            {CORE_EXPERTISE.map((category, index) => (
              <CoreExpertiseCard
                key={category.id}
                category={category}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      <div className={styles.showcase}>
        <section className={styles.section} aria-labelledby="technical-toolkit">
          <SectionHeading
            id="technical-toolkit"
            kicker="02"
            title="Technical Toolkit"
          />
          <div className={styles.toolkitGrid}>
            {TECHNICAL_TOOLKIT.map((category, index) => (
              <SkillCategoryCard
                key={category.id}
                category={category}
                variant="toolkit"
                delay={index * 0.04}
              />
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="developer-tools">
          <SectionHeading
            id="developer-tools"
            kicker="03"
            title={DEVELOPER_TOOLS.title}
            description={DEVELOPER_TOOLS.description}
          />
          <motion.div
            className={styles.toolsPanel}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.toolGroups}>
              {DEVELOPER_TOOLS.groups.map((group) => (
                <div key={group.id} className={styles.toolGroup}>
                  <h3 className={styles.toolGroupTitle}>{group.title}</h3>
                  <ul
                    className={styles.logoGrid}
                    aria-label={`${group.title} tools`}
                  >
                    {group.tools.map((tool) => (
                      <TechLogo
                        key={tool.name}
                        technology={tool}
                        size="compact"
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      </div>
    </>
  );
}
