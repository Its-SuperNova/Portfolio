import React from "react";
import FloatingDock from "@/dock/dock";
import Hero from "./components/hero";
import Sidebar from "@/components/sidebar";
import BrandHeader from "@/components/BrandHeader";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Portfolio & Projects - Ashwin Chandrasekar (Ashhhh) Creative Developer",
  description:
    "Explore Ashwin Chandrasekar's (Ashhhh) impressive portfolio of web development projects, case studies, and creative digital solutions. View Apple Clone, Duchess Pastry, Sevvel Impex, LearnLogicify and more.",
  keywords: [
    "Ashwin Chandrasekar portfolio",
    "Ashhhh projects",
    "Web development projects",
    "React projects",
    "Next.js projects",
    "Creative developer portfolio",
    "UI/UX design projects",
    "Frontend development",
    "Apple Clone project",
    "LearnLogicify",
    "Duchess Pastry",
    "Sevvel Impex",
    "Case studies",
    "Web design portfolio",
  ],
  openGraph: {
    title:
      "Portfolio & Projects - Ashwin Chandrasekar (Ashhhh) Creative Developer",
    description:
      "Explore Ashwin Chandrasekar's (Ashhhh) impressive portfolio of web development projects, case studies, and creative digital solutions.",
    url: "https://ashhhh-portfolio.vercel.app/works",
  },
};

const WorksPage = () => {
  return (
    <div className="bg-white">
      {/* SEO Content - Hidden but accessible to search engines */}
      <div className="sr-only">
        <h1>
          Portfolio & Projects - Ashwin Chandrasekar (Ashhhh) Creative Developer
        </h1>
        <p>
          Explore my impressive collection of web development projects and
          creative digital solutions. From Apple Clone to Duchess Pastry, Sevvel
          Impex, and LearnLogicify — each project showcases my expertise in modern web
          technologies including Next.js, React, Framer Motion, and Tailwind
          CSS.
        </p>
        <p>
          My portfolio demonstrates creative development and design work,
          featuring responsive web applications, e-commerce solutions, and
          innovative digital experiences. View case
          studies and project details to understand my approach to web
          development and design.
        </p>
        <p>
          Ashhhh portfolio projects include frontend development, UI/UX design,
          and full-stack solutions that combine beautiful design with powerful
          functionality.
        </p>
      </div>

      <BrandHeader />
      <Sidebar />
      <FloatingDock />
      <Hero />
    </div>
  );
};

export default WorksPage;
