"use client"
import { useRef } from 'react';
import { useScroll, useTransform, motion } from "framer-motion";
import styles from './style.module.scss';
import Contact from '../Contact';
const SlidingImages: React.FC<{ backgroundColor?: string }> = ({ backgroundColor }) => {
  const container = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  });
  const height = useTransform(scrollYProgress, [0, 0.9], [50, 0]);
  return (
    <div
      id="site-contact"
      ref={container}
      className={styles.slidingImages}
      style={{ backgroundColor }}
    >
      <Contact backgroundColor={backgroundColor} />
      <motion.div style={{ height }} className={styles.circleContainer}>
        <div className={styles.circle} style={{ backgroundColor }}></div>
      </motion.div>
    </div>
  );
};

export default SlidingImages;
