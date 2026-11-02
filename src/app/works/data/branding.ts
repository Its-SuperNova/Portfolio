export interface BrandingProject {
  id: number;
  url: string;
  title: string;
  tags: string[];
  category: "Branding";
  image: string;
  slideImages: string[];
}

export const brandingProjects: BrandingProject[] = [
  {
    id: 1,
    url: "driplingua",
    title: "Driplingua - Brand Identity",
    tags: ["Brand Identity", "Logo Design", "Typography", "Visual Identity"],
    category: "Branding",
    image: "/images/project/Driplingua-Branding.png",
    slideImages: Array.from(
      { length: 17 },
      (_, i) => `/images/project/driplingua-Branding/${i + 1}.webp`,
    ),
  },
];
