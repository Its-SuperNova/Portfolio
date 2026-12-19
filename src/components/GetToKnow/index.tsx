"use client";
import { useInView } from "react-intersection-observer";
import SlideUpWord from "@/components/TextAnimations/SlideUpWord";
import FadeTransition from "@/components/TextAnimations/textFade";
import { motion } from "framer-motion";
import { gridSlideUp, gridFadeIn } from "@/components/TextAnimations/animation";
import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./styles.module.css";

export default function GetToKnow() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const checkScreenSize = () => {
      setIsMobile(media.matches);
    };

    checkScreenSize();
    media.addEventListener("change", checkScreenSize);

    return () => media.removeEventListener("change", checkScreenSize);
  }, []);

  const { ref: descriptionRef, inView: isInView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const { ref: gridRef, inView: isGridInView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const title = ["The Creative Developer", "You Wish You Hired Sooner!"];
  const title2 = ["The Creative Developer You Wish You Hired Sooner!"];
  const description =
    "I don’t just build websites—I create high-energy digital experiences that look stunning, feel seamless, and perform like a dream. Whether it's designing sleek, user-first interfaces or developing high-performance applications, I bring bold creativity, technical mastery, and a touch of magic to every project.";

  return (
    <div ref={descriptionRef} className="w-full py-8 md:py-12 px-5 md:px-0">
      <div className="max-w-[1400px] mx-auto flex flex-col items-start gap-4 md:gap-6">
        <SlideUpWord
          title={isMobile ? title2 : title}
          isInView={isInView}
          className="text-[24px] md:text-3xl leading-tight"
        />
        <div className="text-lg md:text-2xl font-thin text-[#535353]">
          <FadeTransition description={description} isInView={isInView} />
        </div>

        {/* Grid Section */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-8 md:mt-12 w-full"
        >
          {[
            {
              title: "Designing",
              icon: "/svg/design-priciple/minimalism.svg",
              text: "Creating clean, intuitive interfaces with thoughtful layouts, smooth interactions, and attention to detail.",
            },
            {
              title: "Developing",
              icon: "/svg/design-priciple/animation.svg",
              text: "Building fast, scalable applications with modern technologies, clean code, and reliable architecture.",
            },
            {
              title: "The Ultimate Blend",
              icon: "/svg/design-priciple/smooth-scroll.svg",
              text: "Combining design thinking, engineering, and AI to create intelligent, seamless digital experiences.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="relative min-h-[280px] overflow-hidden rounded-[24px] bg-[#F7F7F7] p-6 md:min-h-[500px] md:p-8"
              variants={gridSlideUp}
              initial="initial"
              animate={isGridInView ? "open" : "initial"}
            >
              <div className="relative z-10">
                <div className="relative h-12 w-12 md:h-14 md:w-14">
                  <Image
                    src={item.icon}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <motion.h2
                  className="text-2xl md:text-[36px] font-normal pt-4 md:pt-5"
                  variants={gridSlideUp}
                  initial="initial"
                  animate={isGridInView ? "open" : "initial"}
                >
                  {item.title}
                </motion.h2>
                <motion.p
                  className="text-base md:text-2xl text-[#535353] pt-3 md:pt-[15px] leading-relaxed"
                  variants={gridFadeIn}
                  initial="initial"
                  animate={isGridInView ? "open" : "initial"}
                >
                  {item.text}
                </motion.p>
              </div>
              <span className={styles.watermark} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
