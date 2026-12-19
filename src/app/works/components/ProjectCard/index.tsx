"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { IoArrowForwardSharp, IoArrowUp } from "react-icons/io5";
import { useRouter } from "next/navigation";
import VideoBanner from "../VideoBanner";

export interface Project {
  id: number;
  url: string;
  title: string;
  subtitle?: string;
  label?: string;
  year?: string;
  tags: string[];
  category: "Frontend" | "Full Stack";
  image: string;
  link?: string;
  description?: string;
  technologies?: string[];
  features?: string[];
  challenges?: string;
  solution?: string;
  sourceCode?: string;
  livePreview?: string;
  bannerVideo?: string;
  logo?: string;
}

export interface CaseStudy {
  id: number;
  url: string;
  title: string;
  subtitle?: string;
  label?: string;
  year?: string;
  tags: string[];
  category: "Case Study";
  image: string;
}

export interface BrandingProject {
  id: number;
  url: string;
  title: string;
  subtitle?: string;
  label?: string;
  year?: string;
  tags: string[];
  category: "Branding";
  image: string;
}

export default function ProjectCard({
  project,
  index,
  priority = false,
}: {
  project: Project | CaseStudy | BrandingProject;
  index?: number;
  priority?: boolean;
}) {
  const [imageError, setImageError] = useState(false);
  const router = useRouter();

  const href =
    "link" in project && project.link
      ? project.link
      : project.category === "Case Study"
        ? `/works/case-studies/${project.url}`
        : project.category === "Branding"
          ? `/works/branding/${project.url}`
          : `/works/${project.url}`;

  const handleClick = () => {
    if (!href) return;
    if (href.startsWith("http")) {
      window.open(href, "_blank");
    } else {
      router.push(href);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`group ${href ? "cursor-pointer" : ""}`}
      onClick={handleClick}
    >
      <div className="overflow-hidden rounded-2xl mb-5 relative aspect-[1700/1275] shadow-none">
        {"bannerVideo" in project && project.bannerVideo ? (
          <VideoBanner
            src={project.bannerVideo}
            title={project.title}
            logo={project.logo}
            logoSizes="(max-width: 768px) 100vw, 50vw"
            videoClassName="transition-transform duration-700 md:group-hover:scale-105"
          />
        ) : !imageError ? (
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            quality={90}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 md:group-hover:scale-105"
            onError={() => setImageError(true)}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">Image not available</span>
          </div>
        )}
        <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium tracking-wide text-black md:top-5 md:left-5 md:px-4 md:py-2 md:text-sm">
          {String(index ?? project.id).padStart(2, "0")}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#AC0302] text-white md:top-5 md:right-5 md:h-12 md:w-12">
          <IoArrowUp className="h-4 w-4 rotate-45 transition-transform duration-300 md:h-5 md:w-5 md:group-hover:rotate-[135deg]" />
        </span>
      </div>
      <div className="px-1">
        <div className="flex items-start justify-between gap-4">
          <div className="relative min-w-0">
            <h3
              className={`text-2xl font-medium tracking-tight transition-all duration-300 md:text-[32px] ${href ? "md:group-hover:translate-x-8" : ""}`}
            >
              {project.title}
            </h3>
            {href && (
              <IoArrowForwardSharp className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 opacity-0 -translate-x-2 transition-all duration-300 md:group-hover:opacity-100 md:group-hover:translate-x-0" />
            )}
          </div>
          {"label" in project && project.label ? (
            <div className="shrink-0 pt-1 text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black md:text-sm">
                {project.label}
              </p>
              {"year" in project && project.year ? (
                <p className="mt-1 text-sm text-[#8A8A8A]">{project.year}</p>
              ) : null}
            </div>
          ) : null}
        </div>
        {"subtitle" in project && project.subtitle ? (
          <>
            <span
              aria-hidden
              className="mb-2 block h-px w-10 bg-[#C8C8C8]"
            />
            <p className="max-w-[34ch] text-base leading-relaxed text-[#6B6B6B] md:max-w-[38ch] md:text-lg">
              {project.subtitle}
            </p>
          </>
        ) : null}
      </div>
    </motion.div>
  );
}
