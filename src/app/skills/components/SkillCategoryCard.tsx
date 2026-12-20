"use client";

import { motion } from "framer-motion";
import type { SkillCategory } from "../data/skills";
import SkillTag from "./SkillTag";
import TechLogo from "./TechLogo";
import styles from "./skills.module.css";

type SkillCategoryCardProps = {
  category: SkillCategory;
  variant: "featured" | "toolkit";
  delay?: number;
};

export default function SkillCategoryCard({
  category,
  variant,
  delay = 0,
}: SkillCategoryCardProps) {
  const logoSize = variant === "featured" ? "featured" : "toolkit";

  return (
    <motion.article
      className={`${styles.card} ${
        variant === "featured" ? styles.cardFeatured : styles.cardToolkit
      } ${category.accent === "design" ? styles.cardDesign : ""} ${
        category.accent === "ai" ? styles.cardAi : ""
      }`}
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
              size={logoSize}
            />
          ))}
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

      <div className={styles.cardCopy}>
        <h3 className={styles.cardTitle}>{category.title}</h3>
        <p className={styles.cardDescription}>{category.description}</p>
      </div>
    </motion.article>
  );
}
