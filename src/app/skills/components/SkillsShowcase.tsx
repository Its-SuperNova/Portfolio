"use client";

import { motion } from "framer-motion";
import {
  CORE_EXPERTISE,
  DEVELOPER_TOOLS,
  TECHNICAL_TOOLKIT,
} from "../data/skills";
import CoreExpertiseCard from "./CoreExpertiseCard";
import SectionHeading from "./SectionHeading";
import SkillCategoryCard from "./SkillCategoryCard";
import TechLogo from "./TechLogo";
import styles from "./skills.module.css";

export default function SkillsShowcase() {
  return (
    <div className={styles.showcase}>
      <section className={styles.section} aria-labelledby="core-expertise">
        <SectionHeading
          id="core-expertise"
          kicker="01"
          title="Core Expertise"
        />
        <div className={styles.coreGrid}>
          {CORE_EXPERTISE.map((category, index) => (
            <CoreExpertiseCard
              key={category.id}
              category={category}
              delay={index * 0.05}
            />
          ))}
        </div>
      </section>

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
                    <TechLogo key={tool.name} technology={tool} size="compact" />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
