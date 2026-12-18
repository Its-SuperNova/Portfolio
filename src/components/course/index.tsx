"use client"
import React from 'react'
import styles from "./styles.module.css"
import Description from "./Description"
import Grid from "./grid"
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"
 
const CoursePage: React.FC = () => {
  return (
    <div>
      <div className={styles.main}>
        <Description />
        <Grid />
        <div className="flex justify-center pt-8 pb-16 md:pb-24">
          <InteractiveHoverButton
            text="View All Works"
            href="/works"
            className="w-48 border-neutral-400 text-neutral-600"
            accentClassName="bg-neutral-500"
            hoverLabelClassName="text-white"
          />
        </div>
      </div>
    </div>
  );
};

export default CoursePage
