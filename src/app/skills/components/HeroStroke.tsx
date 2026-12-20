"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";
import styles from "./skills.module.css";

gsap.registerPlugin(DrawSVGPlugin, useGSAP);

export default function HeroStroke() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const strokes = gsap.utils.toArray<SVGGeometryElement>(
        root.querySelectorAll("path, line, polyline, polygon, circle, ellipse, rect")
      );

      if (!strokes.length) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(strokes, { drawSVG: "100%" });
        return;
      }

      gsap.set(strokes, { drawSVG: "0%" });
      gsap.to(strokes, {
        drawSVG: "100%",
        duration: 2.4,
        stagger: 0.18,
        ease: "power2.inOut",
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className={styles.strokeLayer} aria-hidden="true">
      <svg
        className={styles.strokeBg}
        width="745"
        height="547"
        viewBox="0 0 745 547"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0.0012207 521.75C451.922 521.726 488.815 -17.9164 242.958 27.7399C234.128 29.3797 225.213 32.3911 217.455 36.9148C74.4951 120.267 164.506 461.004 740.501 378.233"
          strokeWidth="50"
          stroke="url(#paint0_linear_216_6)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_216_6"
            x1="53.0012"
            y1="141.498"
            x2="518.501"
            y2="399.998"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.4" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className={styles.strokeBgRight}
        width="390"
        height="636"
        viewBox="0 0 390 636"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M52.0761 8.77734C-1.92388 152.777 -11.6239 474.977 381.576 611.777"
          strokeWidth="50"
          stroke="url(#paint0_linear_217_2)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_217_2"
            x1="314.001"
            y1="268.277"
            x2="45.4099"
            y2="438.433"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.4" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
