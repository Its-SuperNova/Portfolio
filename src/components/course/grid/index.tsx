"use client";

import React from "react";
import Card from "@/app/works/components/ProjectCard";
import { homeProjects } from "./homeProjects";

export default function ProjectGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px]">
      {homeProjects.map((project, i) => (
        <Card key={project.url} project={project} index={i + 1} />
      ))}
    </div>
  );
}
