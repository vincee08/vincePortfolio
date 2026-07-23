"use client";

import { portfolioData } from "@/data/portfolio";
import { ProjectSlider } from "@/components/ui/ProjectSlider";

export function Projects() {
  return (
    <div id="projects" className="w-full">
      <ProjectSlider 
        projects={portfolioData.projects} 
      />
    </div>
  );
}
