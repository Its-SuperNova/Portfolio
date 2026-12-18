"use client";
import React, { useState } from "react";
import BlurText from "@/components/ui/blurtext";
import { Inter_Tight } from "next/font/google";
import { LuListFilter } from "react-icons/lu";
import RoundButton from "@/components/buttons/roundButton";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";
import { caseStudies } from "../data/case-studies";
import { brandingProjects } from "../data/branding";
// Import Inter Tight font with specific weights
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400"],
});

const TABS = [
  "All",
  "Design",
  "Development",
  "Branding",
  "Case Study",
] as const;
type Tab = (typeof TABS)[number];

const PRIMARY_RED = "#AC0302";

const SHOWN_DEVELOPMENT_PROJECTS = [
  "apple-clone",
  "duchess-pastry",
  "sevvel-impex",
  "learnlogicify-landing-lms",
];
const developmentProjects = projects.filter((project) =>
  SHOWN_DEVELOPMENT_PROJECTS.includes(project.url),
);

const getItemsForTab = (tab: Tab) => {
  switch (tab) {
    case "All":
      return [...developmentProjects, ...caseStudies, ...brandingProjects];
    case "Design":
      return caseStudies;
    case "Development":
      return developmentProjects;
    case "Branding":
      return brandingProjects;
    case "Case Study":
      return caseStudies;
  }
};

const Hero = () => {
  const [activeTab, setActiveTab] = useState<Tab>("All");

  const filteredItems = getItemsForTab(activeTab);

  return (
    <div className="min-h-screen">
      <div className="md:mx-[60px]">
        <div className="flex flex-col justify-center max-w-[1200px] mx-auto md:pt-32 mt-24 md:mt-32">
          {/* First line */}
          <BlurText
            text="Projects that bring "
            delay={150}
            animateBy="words"
            direction="top"
            className={`text-[40px] sm:text-[60px] md:text-[80px] lg:text-[100px] text-black leading-none text-center md:mx-0 mx-[20px] ${interTight.className}`}
          />

          {/* Second line */}
          <BlurText
            text="my vision to life"
            delay={150}
            animateBy="words"
            direction="top"
            className={`text-[40px] sm:text-[60px] md:text-[80px] lg:text-[100px] text-black leading-none text-center md:mx-0 mx-[20px] ${interTight.className}`}
          />

          {/* Tab buttons */}
          <motion.div
            className="flex gap-2 md:gap-4 md:mt-12 mt-8 items-center w-full overflow-x-auto md:overflow-visible scrollbar-hide md:px-0 "
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {TABS.map((tab, index) => (
              <motion.div
                key={tab}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
              >
                <RoundButton
                  backgroundColor={PRIMARY_RED}
                  className={`${tab === "All" ? "w-[90px]" : "w-[140px]"
                    } text-[14px] md:text-[16px] h-[44px] md:h-[56px] transition-all duration-300 ${index === 0 ? "ml-[20px] md:ml-0" : ""
                    }`}
                  style={{
                    backgroundColor: activeTab === tab ? "black" : "white",
                    color: activeTab === tab ? "white" : "black",
                  }}
                  onClick={() => setActiveTab(tab)}
                >
                  <p className="z-10">{tab}</p>
                </RoundButton>
              </motion.div>
            ))}
            <div className="flex-1" />
            <motion.div
              className="hidden md:block"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
            >
              <RoundButton
                backgroundColor={PRIMARY_RED}
                className="w-[56px] h-[56px]"
              >
                <LuListFilter className="z-10" />
              </RoundButton>
            </motion.div>
          </motion.div>

          {/* Projects Grid */}
          <div className="mt-16 mb-32 md:mx-0 mx-[20px]">
            <AnimatePresence mode="wait">
              {filteredItems.length > 0 ? (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
                >
                  {filteredItems.map((item, i) => (
                    <ProjectCard
                      key={`${item.category}-${item.id}`}
                      project={item}
                      index={i + 1}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.p
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="py-24 text-center text-[18px] text-black/50"
                >
                  {activeTab} work is on its way.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
