import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills & Expertise - Ashwin Chandrasekar (Ashhhh) Creative Developer",
  description:
    "Explore Ashwin Chandrasekar's skills across software development, frontend engineering, UI/UX and product design, backend development, and AI application engineering.",
  keywords: [
    "Ashwin Chandrasekar skills",
    "Ashhhh skills",
    "Creative developer skills",
    "React developer skills",
    "Next.js developer skills",
    "TypeScript skills",
    "Frontend development skills",
    "UI/UX design skills",
    "Backend development skills",
    "AI application engineering",
    "JavaScript skills",
    "Tailwind CSS skills",
    "GSAP skills",
    "Lenis skills",
  ],
  openGraph: {
    title:
      "Skills & Expertise - Ashwin Chandrasekar (Ashhhh) Creative Developer",
    description:
      "Explore Ashwin Chandrasekar's skills across software development, frontend engineering, UI/UX and product design, backend development, and AI application engineering.",
    url: "https://ashhhh-portfolio.vercel.app/skills",
  },
};

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
