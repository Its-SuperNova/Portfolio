"use client";

import { useEffect, useRef } from "react";
import {
  intensityValue,
  loadCustomFigure,
  loadHairlineKernel,
  type CustomFigureName,
} from "../hairline/loadHairline";
import styles from "./skills.module.css";

type HairlineFigureProps = {
  name: CustomFigureName;
  label: string;
  intensity?: number;
};

export default function HairlineFigure({
  name,
  label,
  intensity = 0.32,
}: HairlineFigureProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let cancelled = false;
    let destroy: (() => void) | undefined;

    (async () => {
      const [HL, figure] = await Promise.all([
        loadHairlineKernel(),
        loadCustomFigure(name),
      ]);
      if (cancelled || !stageRef.current) return;

      HL.inject(document);
      stage.setAttribute("data-hairline", figure.name);
      stage.setAttribute("data-hairline-theme", "dark");
      stage.setAttribute("role", "img");
      stage.setAttribute("aria-label", label);

      const svg = HL.mk(
        "svg",
        { viewBox: "0 0 400 320", "aria-hidden": "true" },
        stage,
      );
      let caption = "rest";
      const read = {
        get textContent() {
          return caption;
        },
        set textContent(value: string) {
          caption = value == null ? "" : String(value);
        },
      };

      const handle = figure.mount(
        { stage, svg, read },
        intensityValue(figure.range, intensity),
      );
      destroy = () => {
        handle.destroy();
        stage.replaceChildren();
        stage.removeAttribute("data-hairline");
        stage.removeAttribute("data-hairline-theme");
        stage.removeAttribute("role");
        stage.removeAttribute("aria-label");
      };
    })().catch((error) => {
      console.error(error);
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [name, label, intensity]);

  return (
    <div
      ref={stageRef}
      className={styles.illustrationFigure}
    />
  );
}
