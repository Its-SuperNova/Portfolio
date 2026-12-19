"use client";
import { useInView } from "react-intersection-observer";
import SlideUpWord from "@/components/TextAnimations/SlideUpWord"
import styles from "./styles.module.css";

export default function Index() {
  const { ref: descriptionRef, inView: isInView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const title = ["Impressive Works"];
  const subTitle = [
    "HERE’S A SELECTION OF PROJECTS THAT SHOWCASE MY PASSION FOR DESIGN AND DEVELOPMENT, REFLECTING CREATIVITY AND INNOVATION.",
  ];

  return (
    <div ref={descriptionRef} className={styles.description}>
      <SlideUpWord
        title={title}
        isInView={isInView}
        className={styles.title}
      />
      {/* Subtitle without DM Sans font */}
      <SlideUpWord
        title={subTitle}
        isInView={isInView}
        className={styles.subTitle}
      />
    </div>
  );
}
