"use client";

import {
  Exploded,
  Hub,
  Keyboard,
  Laptop,
} from "@lucasmarkes/hairline/react";
import type { IllustrationId } from "../data/skills";
import styles from "./skills.module.css";

type SkillIllustrationProps = {
  illustration: IllustrationId;
};

const FIGURES = {
  programming: {
    Figure: Keyboard,
    label: "A keyboard representing programming languages",
    slot: "illustrationProgramming",
  },
  frontend: {
    Figure: Laptop,
    label: "A laptop representing frontend development",
    slot: "illustrationFrontend",
  },
  design: {
    Figure: Exploded,
    label: "An exploded app window representing product design",
    slot: "illustrationDesign",
  },
  foundations: {
    Figure: Hub,
    label: "A hub of connected tiles representing engineering foundations",
    slot: "illustrationFoundations",
  },
} as const;

export default function SkillIllustration({
  illustration,
}: SkillIllustrationProps) {
  const figure = FIGURES[illustration];
  const Figure = figure.Figure;

  return (
    <div className={`${styles.illustrationSlot} ${styles[figure.slot]}`}>
      <Figure
        className={styles.illustrationFigure}
        theme="dark"
        intensity={0.4}
        label={figure.label}
      />
    </div>
  );
}
