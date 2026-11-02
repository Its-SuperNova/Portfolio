import styles from "./style.module.scss";
import { useInView, motion } from "framer-motion";
import { useRef } from "react";
import { slideUp, opacity } from "./animation";
import { BsArrowUpRight } from "react-icons/bs";
import GsapMagnetic from "../buttons/magnetic/gsap";
import Magnetic from "../../common/Magnetic";

const Description: React.FC = () => {
  const phrase =
    "Part designer, part developer, always curious. I love turning random ideas into things people can actually use, mixing creativity with code to build thoughtful digital experiences.";

  const description = useRef<HTMLDivElement>(null);
  const isInView = useInView(description);

  return (
    <div ref={description} className={styles.description}>
      <div className={styles.body}>
        <p className={styles.mainPara}>
          {phrase.split(" ").map((word, index) => (
            <span key={index} className={styles.mask}>
              <motion.span
                variants={slideUp}
                custom={index}
                animate={isInView ? "open" : "closed"}
                key={index}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </p>
        <div className={styles.right}>
          <motion.p
            className={styles.subPara}
            variants={opacity}
            animate={isInView ? "open" : "closed"}
          >
            From obsessing over pixels to bringing products to life, I enjoy
            figuring out how to make things work better, look better, and feel
            a little more delightful. And yes, sometimes that tiny animation
            really does need another 20 iterations.
          </motion.p>
          <div className={styles.about}>
            <Magnetic>
              <p className={styles.hoverEffect}>More about Ashhh</p>
            </Magnetic>
            <GsapMagnetic>
              <div className={styles.button}>
                <BsArrowUpRight />
              </div>
            </GsapMagnetic>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Description;
