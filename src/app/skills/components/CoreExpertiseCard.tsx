"use client";

import { motion } from "framer-motion";
import {
  Binary,
  Boxes,
  Cpu,
  Database,
  Network,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ConceptIcon, SkillCategory } from "../data/skills";
import SkillIllustration from "./SkillIllustration";
import SkillTag from "./SkillTag";
import TechLogo from "./TechLogo";
import styles from "./skills.module.css";

const CONCEPT_ICONS: Record<ConceptIcon, LucideIcon> = {
  dsa: Binary,
  oop: Boxes,
  dbms: Database,
  os: Cpu,
  networks: Network,
  "system-design": Workflow,
};

type CoreExpertiseCardProps = {
  category: SkillCategory;
  delay?: number;
};

export default function CoreExpertiseCard({
  category,
  delay = 0,
}: CoreExpertiseCardProps) {
  return (
    <motion.article
      className={`${styles.card} ${styles.cardFeatured} ${
        category.accent === "programming" ? styles.cardProgramming : ""
      } ${category.accent === "frontend" ? styles.cardFrontend : ""} ${
        category.accent === "design" ? styles.cardDesign : ""
      } ${category.accent === "foundations" ? styles.cardFoundations : ""}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -20px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {category.technologies.length > 0 ? (
        <ul
          className={styles.logoGrid}
          aria-label={`${category.title} technologies`}
        >
          {category.technologies.map((technology) => (
            <TechLogo
              key={technology.name}
              technology={technology}
              size="featured"
            />
          ))}
        </ul>
      ) : null}

      {category.concepts && category.concepts.length > 0 ? (
        <ul
          className={styles.tagList}
          aria-label={`${category.title} concepts`}
        >
          {category.concepts.map((concept) => {
            const Icon = CONCEPT_ICONS[concept.icon];
            return (
              <SkillTag
                key={concept.icon}
                label={concept.name}
                icon={<Icon size={14} strokeWidth={1.75} aria-hidden="true" />}
              />
            );
          })}
        </ul>
      ) : null}

      {category.tags && category.tags.length > 0 ? (
        <ul
          className={styles.tagList}
          aria-label={`${category.title} capabilities`}
        >
          {category.tags.map((tag) => (
            <SkillTag key={tag} label={tag} />
          ))}
        </ul>
      ) : null}

      <div className={styles.cardFooter}>
        <div className={styles.cardCopy}>
          <h3 className={styles.cardTitle}>{category.title}</h3>
          <p className={styles.cardDescription}>{category.description}</p>
        </div>
      </div>
      {category.illustration ? (
        <SkillIllustration illustration={category.illustration} />
      ) : null}
    </motion.article>
  );
}
