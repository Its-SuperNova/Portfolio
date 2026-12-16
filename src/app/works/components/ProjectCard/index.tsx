"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { IoArrowForwardSharp } from "react-icons/io5";
import { useRouter } from "next/navigation";
import VideoBanner from "../VideoBanner";

export interface Project {
  id: number;
  url: string;
  title: string;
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
  tags: string[];
  category: "Case Study";
  image: string;
}

export interface BrandingProject {
  id: number;
  url: string;
  title: string;
  tags: string[];
  category: "Branding";
  image: string;
}

export default function ProjectCard({
  project,
}: {
  project: Project | CaseStudy | BrandingProject;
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
          : null;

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
      <div className="overflow-hidden shadow-lg rounded-2xl mb-5 relative aspect-[16/9]">
        {"bannerVideo" in project && project.bannerVideo ? (
          <VideoBanner
            src={project.bannerVideo}
            title={project.title}
            logo={project.logo}
            logoSizes="(max-width: 768px) 60vw, 30vw"
            videoClassName="transition-transform duration-700 md:group-hover:scale-105"
          />
        ) : !imageError ? (
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 md:group-hover:scale-105"
            onError={() => setImageError(true)}
            priority
            loading="eager"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">Image not available</span>
          </div>
        )}
      </div>
      <div className="px-1">
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {project.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-block px-3 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="relative">
          <h3
            className={`text-2xl font-medium transition-all duration-300 ${href ? "md:group-hover:translate-x-8" : ""}`}
          >
            {project.title}
          </h3>
          {href && (
            <IoArrowForwardSharp className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 opacity-0 -translate-x-2 transition-all duration-300 md:group-hover:opacity-100 md:group-hover:translate-x-0" />
          )}
        </div>
      </div>
    </motion.div>
  );
}
