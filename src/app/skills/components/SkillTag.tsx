import type { ReactNode } from "react";
import styles from "./skills.module.css";

type SkillTagProps = {
  label: string;
  icon?: ReactNode;
};

export default function SkillTag({ label, icon }: SkillTagProps) {
  return (
    <li className={`${styles.tagItem} ${styles.tag}`}>
      {icon ? <span className={styles.tagIcon}>{icon}</span> : null}
      <span>{label}</span>
    </li>
  );
}
