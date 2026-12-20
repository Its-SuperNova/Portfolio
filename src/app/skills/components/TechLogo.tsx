"use client";

import Image from "next/image";
import type { IconType } from "react-icons";
import { DiMysql } from "react-icons/di";
import { FaJava } from "react-icons/fa";
import {
  SiC,
  SiClaudecode,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiGsap,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiLottiefiles,
  SiNeon,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVitest,
} from "react-icons/si";
import type { IconName, Technology } from "../data/skills";
import styles from "./skills.module.css";

const ICONS: Record<IconName, IconType> = {
  c: SiC,
  cplusplus: SiCplusplus,
  java: FaJava,
  python: SiPython,
  javascript: SiJavascript,
  typescript: SiTypescript,
  html5: SiHtml5,
  css3: SiCss,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  figma: SiFigma,
  framer: SiFramer,
  nodejs: SiNodedotjs,
  nestjs: SiNestjs,
  express: SiExpress,
  postgresql: SiPostgresql,
  neon: SiNeon,
  redis: SiRedis,
  mysql: DiMysql,
  gemini: SiGooglegemini,
  gsap: SiGsap,
  framermotion: SiFramer,
  lottiefiles: SiLottiefiles,
  jest: SiJest,
  vitest: SiVitest,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  postman: SiPostman,
  vercel: SiVercel,
  claudecode: SiClaudecode,
};

type TechLogoProps = {
  technology: Technology;
  size?: "featured" | "toolkit" | "compact";
};

export function TechMark({
  technology,
  size = "toolkit",
}: TechLogoProps) {
  const { logo } = technology;
  const sizeClass =
    size === "featured"
      ? styles.logoFeatured
      : size === "compact"
        ? styles.logoCompact
        : styles.logoToolkit;

  if (!logo) return null;

  const Icon = logo.type === "icon" ? ICONS[logo.name] : null;

  return (
    <span className={`${styles.logoMark} ${sizeClass}`} aria-hidden="true">
      {logo.type === "image" ? (
        <Image
          src={logo.src}
          alt=""
          width={40}
          height={40}
          className={styles.logoImage}
        />
      ) : Icon ? (
        <Icon className={styles.logoIcon} style={{ color: logo.color }} />
      ) : null}
    </span>
  );
}

export default function TechLogo({
  technology,
  size = "toolkit",
}: TechLogoProps) {
  const { name, logo, emphasis } = technology;

  if (!logo) {
    return (
      <li className={`${styles.tagItem} ${styles.tag}`}>{name}</li>
    );
  }

  return (
    <li
      className={`${styles.logoItem} ${emphasis ? styles.logoEmphasized : ""}`}
    >
      <TechMark technology={technology} size={size} />
      <span className={styles.logoLabel}>{name}</span>
    </li>
  );
}
