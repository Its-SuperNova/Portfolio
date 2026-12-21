import type {
  BrandingProject,
  CaseStudy,
  Project,
} from "@/app/works/components/ProjectCard";

type HomeProject = Pick<
  Project,
  | "id"
  | "url"
  | "title"
  | "subtitle"
  | "label"
  | "year"
  | "tags"
  | "category"
  | "image"
  | "link"
  | "bannerVideo"
  | "logo"
>;

type HomeCaseStudy = Pick<
  CaseStudy,
  "id" | "url" | "title" | "subtitle" | "label" | "year" | "tags" | "category" | "image"
>;

type HomeBranding = Pick<
  BrandingProject,
  "id" | "url" | "title" | "subtitle" | "label" | "year" | "tags" | "category" | "image"
>;

// Featured homepage order: Duchess Pastry, Carlic, Driplingua, then the remaining cards.
export const homeProjects: Array<HomeCaseStudy | HomeProject | HomeBranding> = [
  {
    id: 6,
    url: "duchess-pastry",
    title: "Duchess Pastry",
    subtitle: "Bakery storefront with a browsable cake catalogue and orders.",
    label: "Food E-commerce",
    year: "2023",
    tags: ["Next.js", "React", "TypeScript", "TailwindCSS"],
    category: "Frontend",
    image: "/images/Duchess-pastry.png",
    link: "/works/duchess-pastry",
    bannerVideo:
      "https://res.cloudinary.com/dat4ejvpa/video/upload/v1793719354/a167c0d15dc9ad9588d2a8a56851729e_720w_fulqjr.mp4",
    logo: "/images/Duchess-pastry.png",
  },
  {
    id: 1,
    url: "carlic-case-study",
    title: "Carlic",
    subtitle: "Taxi and food delivery mobile app for booking and orders.",
    label: "Concept UX Case Study",
    year: "2025",
    tags: ["UX Research", "UI Design", "User Journey", "Prototyping", "Figma"],
    category: "Case Study",
    image: "/images/project/carlic.png",
  },
  {
    id: 1,
    url: "driplingua",
    title: "Driplingua",
    subtitle: "Brand identity, logo, and visual system.",
    label: "Brand Identity",
    year: "2026",
    tags: ["Brand Identity", "Logo Design", "Typography", "Visual Identity"],
    category: "Branding",
    image: "/images/project/Driplingua-Branding.png",
  },
  {
    id: 2,
    url: "learnlogicify-landing-lms",
    title: "LearnLogicify Landing",
    subtitle: "Company website for courses, teams, and the brand story.",
    label: "Ed-tech Landing",
    year: "2025",
    tags: ["Next.js", "React", "TailwindCSS", "Framer Motion", "GSAP", "Lenis"],
    category: "Frontend",
    image: "/images/ll-landing.webp",
    link: "/works/learnlogicify-landing-lms",
  },
  {
    id: 7,
    url: "sevvel-impex",
    title: "Sevvel Impex",
    subtitle: "Textile export website covering sourcing to global supply.",
    label: "Business Landing",
    year: "2025",
    tags: [],
    category: "Frontend",
    image: "/images/Sevvel-Impex.webp",
    link: "/works/sevvel-impex",
  },
];
