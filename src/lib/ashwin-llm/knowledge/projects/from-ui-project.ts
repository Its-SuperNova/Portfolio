import type { Project } from "@/app/works/data/projects";

import { incomplete, source, unknownFact, verified, yearDate } from "../helpers";
import type { LinkRef } from "../schema/common";
import type { ProjectRecord } from "../schema/project";

const projectsFile = source("projects.ts", "src/app/works/data/projects.ts");
const PORTFOLIO = "https://ashhhh-portfolio.vercel.app";

export function linksFromUiProject(project: Project): LinkRef[] {
  const links: LinkRef[] = [
    {
      label: "Case study",
      href: `${PORTFOLIO}${project.link}`,
      kind: "case-study",
      visibility: "public",
    },
  ];

  if (project.livePreview) {
    links.push({ label: "Live preview", href: project.livePreview, kind: "live", visibility: "public" });
  }

  if (project.sourceCode?.startsWith("http")) {
    links.push({ label: "Source code", href: project.sourceCode, kind: "github", visibility: "public" });
  }

  return links;
}

export function recordFromUiProject(
  project: Project,
  overlay: Partial<ProjectRecord> & Pick<ProjectRecord, "kinds" | "engagement">,
): ProjectRecord {
  return {
    id: project.url,
    slug: project.url,
    displayName: verified(project.title, [projectsFile]),
    status: project.livePreview ? incomplete([projectsFile], "live") : unknownFact([projectsFile]),
    year: verified(yearDate(project.year), [projectsFile]),
    summary: verified(project.description, [projectsFile]),
    purpose: project.whyIBuiltThis
      ? verified(project.whyIBuiltThis.description, [projectsFile])
      : unknownFact([projectsFile]),
    audience: unknownFact([projectsFile]),
    role: unknownFact([projectsFile]),
    responsibilities: unknownFact([projectsFile]),
    timelineNotes: unknownFact([projectsFile]),
    designProcess: project.designPrinciples
      ? verified(
          project.designPrinciples.map((item) => item.title),
          [projectsFile],
        )
      : unknownFact([projectsFile]),
    developmentProcess: unknownFact([projectsFile]),
    technologies: project.technologies
      ? verified(project.technologies, [projectsFile])
      : project.tags.length
        ? incomplete([projectsFile], project.tags)
        : unknownFact([projectsFile]),
    technologyRationale: unknownFact([projectsFile]),
    architecture: unknownFact([projectsFile]),
    features: [],
    challenges: [],
    lessons: project.whatILearned
      ? verified(
          project.whatILearned.map((item) => ({ title: item.title, description: item.description })),
          [projectsFile],
        )
      : unknownFact([projectsFile]),
    outcomes: unknownFact([projectsFile]),
    mediaIds: [`${project.url}-cover`],
    links: linksFromUiProject(project),
    visibility: "public",
    sources: [projectsFile],
    ...overlay,
  };
}

export function uiProject(url: string, projects: Project[]): Project {
  const project = projects.find((item) => item.url === url);
  if (!project) throw new Error(`Missing UI project: ${url}`);
  return project;
}
