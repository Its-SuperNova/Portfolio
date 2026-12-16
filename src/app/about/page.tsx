import React from "react";
import { Metadata } from "next";
import FloatingDock from "@/dock/dock";
import Sidebar from "@/components/sidebar";
import BrandHeader from "@/components/BrandHeader";
import AboutContent from "./components/AboutContent";

export const metadata: Metadata = {
  title: "About Ashwin Chandrasekar (Ashhhh) - Creative Developer & Designer",
  description:
    "Learn more about Ashwin Chandrasekar (Ashhhh), a passionate Creative Developer and Designer. Discover my journey, expertise in Next.js, React, Framer Motion, and modern web technologies.",
  keywords: [
    "About Ashwin Chandrasekar",
    "Ashhhh about",
    "Creative Developer",
    "Web Designer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Framer Motion",
    "Portfolio",
    "Web Development",
    "UI/UX Designer",
    "Full Stack Developer",
  ],
  openGraph: {
    title: "About Ashwin Chandrasekar (Ashhhh) - Creative Developer & Designer",
    description:
      "Learn more about Ashwin Chandrasekar (Ashhhh), a passionate Creative Developer and Designer. Discover my journey, expertise in Next.js, React, Framer Motion, and modern web technologies.",
    url: "https://ashhhh-portfolio.vercel.app/about",
  },
};

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <BrandHeader />
      <Sidebar />
      <FloatingDock />
      <AboutContent />
    </div>
  );
};

export default About;
