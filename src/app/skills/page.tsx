"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Hero from "./components/hero";
import SkillsShowcase from "./components/SkillsShowcase";
import FloatingDock from "@/dock/dock";
import Hire from "./components/Hire";
import SlidingImages from "../../components/Projects";
import Footer from "../../components/Footer";
import Image from "next/image";
import BrandHeader from "@/components/BrandHeader";
import Sidebar from "@/components/sidebar";

const Skills = () => {
  const githubImageRef = useRef(null);
  const githubImageInView = useInView(githubImageRef, { once: true });

  return (
    <>
      <div className="sr-only">
        <h1>
          Skills & Expertise - Ashwin Chandrasekar (Ashhhh) Creative Developer
        </h1>
        <p>
          Explore Ashwin Chandrasekar&apos;s skills across software development,
          frontend engineering, UI/UX and product design, backend development,
          and AI application engineering.
        </p>
        <p>
          Core expertise includes programming languages, frontend development
          with React and Next.js, UI/UX design with Figma and Framer, and
          engineering foundations such as data structures, operating systems
          and system design.
        </p>
        <p>
          Technical toolkit includes Node.js, NestJS, Express.js, PostgreSQL,
          Neon, Redis, MySQL, Gemini API, GSAP, Framer Motion, Lenis,
          LottieFiles, Jest and Vitest.
        </p>
      </div>

      <div className="overflow-x-hidden bg-black">
        <BrandHeader inverted />
        <Sidebar />
        <FloatingDock />
        <Hero />
        <SkillsShowcase />
        <div
          className="mb-16 flex w-full items-center justify-center px-4 sm:mb-[100px] sm:px-8"
          ref={githubImageRef}
        >
          <motion.div
            className="w-full max-w-[1325px]"
            initial={{ y: 18, opacity: 0 }}
            animate={
              githubImageInView ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }
            }
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Image
              src="/images/github-bg.png"
              alt="GitHub"
              width={1325}
              height={1000}
              className="h-auto w-full"
            />
          </motion.div>
        </div>
        <Hire />
        <SlidingImages />
        <Footer />
      </div>
    </>
  );
};

export default Skills;
