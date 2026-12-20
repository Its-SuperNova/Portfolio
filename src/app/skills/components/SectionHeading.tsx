import styles from "./skills.module.css";

type SectionHeadingProps = {
  id: string;
  kicker?: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  id,
  kicker,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <header className={styles.sectionHeader}>
      {kicker ? <p className={styles.kicker}>{kicker}</p> : null}
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      {description ? (
        <p className={styles.sectionDescription}>{description}</p>
      ) : null}
    </header>
  );
}
