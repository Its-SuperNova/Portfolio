import { brandingProjects } from "@/app/works/data/branding";
import { caseStudies } from "@/app/works/data/case-studies";
import { duchessPastry } from "@/app/works/data/duchess-pastry";
import { projects } from "@/app/works/data/projects";

import { source } from "./helpers";
import type { MediaRecord } from "./schema/media";
import type { Visibility } from "./schema/common";

const projectsFile = source("projects.ts", "src/app/works/data/projects.ts");
const caseStudyFile = source("case-studies.ts", "src/app/works/data/case-studies.ts");
const brandingFile = source("branding.ts", "src/app/works/data/branding.ts");
const duchessFile = source("duchess-pastry.ts", "src/app/works/data/duchess-pastry.ts");

const unlistedProjectIds = new Set(["quarto", "cineflex", "gemini-clone"]);

function projectVisibility(projectId: string): Visibility {
  return unlistedProjectIds.has(projectId) ? "unlisted" : "public";
}

const projectCovers: MediaRecord[] = projects.map((project) => ({
  id: `${project.url}-cover`,
  src: project.image,
  type: "image",
  alt: project.title,
  projectIds: [project.url],
  order: 0,
  visibility: projectVisibility(project.url),
  sources: [projectsFile],
}));

const existingLocalVideos = new Set([
  "/videos/project/apple.mp4",
  "/videos/project/cineflex.mp4",
  "/videos/project/gemini.mp4",
]);

const projectVideos: MediaRecord[] = projects.flatMap((project) => {
  const records: MediaRecord[] = [];
  if (
    project.videoUrl &&
    project.url !== "learnlogicify-landing-lms" &&
    project.url !== "quarto" &&
    (project.videoUrl.startsWith("http") || existingLocalVideos.has(project.videoUrl))
  ) {
    records.push({
      id: `${project.url}-video`,
      src: project.videoUrl,
      type: "video",
      projectIds: [project.url],
      order: 1,
      visibility: projectVisibility(project.url),
      sources: [projectsFile],
    });
  }
  if (project.bannerVideo) {
    records.push({
      id: `${project.url}-banner`,
      src: project.bannerVideo,
      type: "video",
      projectIds: [project.url],
      order: 1,
      visibility: projectVisibility(project.url),
      sources: [projectsFile],
    });
  }
  if (project.previewVideo) {
    records.push({
      id: `${project.url}-review`,
      src: project.previewVideo,
      type: "video",
      projectIds: [project.url],
      order: 2,
      visibility: projectVisibility(project.url),
      sources: [projectsFile],
    });
  }
  return records;
});

const carlic = caseStudies.find((item) => item.url === "carlic-case-study");
const driplingua = brandingProjects.find((item) => item.url === "driplingua");

const carlicMedia: MediaRecord[] = carlic
  ? [
      {
        id: "carlic-cover",
        src: carlic.image,
        type: "image",
        alt: "Carclic",
        projectIds: ["carlic-case-study"],
        order: 0,
        visibility: "public",
        sources: [caseStudyFile],
      },
      ...(carlic.slideImages ?? []).map((src, index) => ({
        id: `carlic-slide-${index + 1}`,
        src,
        type: "slide" as const,
        alt: `Carclic slide ${index + 1}`,
        projectIds: ["carlic-case-study"],
        order: index + 1,
        visibility: "public" as const,
        sources: [caseStudyFile],
      })),
    ]
  : [];

const brandingMedia: MediaRecord[] = driplingua
  ? [
      {
        id: "driplingua-brand-cover",
        src: driplingua.image,
        type: "image",
        alt: "Driplingua brand identity",
        projectIds: ["driplingua-branding"],
        order: 0,
        visibility: "public",
        sources: [brandingFile],
      },
      ...driplingua.slideImages.map((src, index) => ({
        id: `driplingua-brand-slide-${index + 1}`,
        src,
        type: "slide" as const,
        alt: `Driplingua branding slide ${index + 1}`,
        projectIds: ["driplingua-branding"],
        order: index + 1,
        visibility: "public" as const,
        sources: [brandingFile],
      })),
    ]
  : [];

const duchessStorefrontVideo = duchessPastry.storefront.screens[0]?.video;
const duchessGalleryVideos = duchessPastry.storefront.gallery.screens
  .map((screen) => screen.video)
  .filter((video): video is string => Boolean(video));

export const media: MediaRecord[] = [
  ...projectCovers,
  ...projectVideos,
  ...carlicMedia,
  ...brandingMedia,
  ...(duchessStorefrontVideo
    ? [
        {
          id: "duchess-pastry-storefront",
          src: duchessStorefrontVideo,
          type: "video" as const,
          projectIds: ["duchess-pastry"],
          order: 3,
          visibility: "public" as const,
          sources: [duchessFile],
        },
      ]
    : []),
  ...duchessGalleryVideos.map((src, index) => ({
    id: `duchess-pastry-gallery-${index + 1}`,
    src,
    type: "video" as const,
    projectIds: ["duchess-pastry"],
    order: index + 4,
    visibility: "public" as const,
    sources: [duchessFile],
  })),
];
