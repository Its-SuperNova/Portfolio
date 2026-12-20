import React from "react";
import BlurText from "@/components/ui/blurtext";
import { PAGE_INTRO } from "../data/skills";

const Hero = () => {
  return (
    <header className="flex w-full flex-col items-center justify-center px-4 pb-10 pt-28 sm:pb-14 sm:pt-36 md:pb-16">
      <BlurText
        text={PAGE_INTRO.heading}
        delay={150}
        animateBy="words"
        direction="top"
        className="text-center text-[clamp(2.25rem,8vw,6.25rem)] leading-[1.1] text-white"
      />
      <p className="mt-6 max-w-[640px] text-center text-base font-light leading-relaxed text-[#9ca3af] sm:text-lg">
        {PAGE_INTRO.description}
      </p>
    </header>
  );
};

export default Hero;
