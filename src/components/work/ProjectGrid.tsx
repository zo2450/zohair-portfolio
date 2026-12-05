import { work } from "@/resources";
import type { Project } from "@/types";
import { spansFor } from "./WorkBento";
import { ProjectCard } from "./ProjectCard";
import { DesignCarousel } from "./DesignCarousel";
import { RevealGrid } from "./RevealGrid";
import bento from "./WorkBento.module.scss";

const isProduction = process.env.NODE_ENV === "production";

/**
 * Repos and design files from `work.projects`, in the same bento as the case studies. The Figma
 * projects share one carousel card, placed where the first of them is listed. Drafts show in dev only.
 */
export function ProjectGrid() {
  const projects = work.projects.filter((project) => !(isProduction && project.draft));
  const designs = projects.filter((project) => project.kind === "figma");
  const items: Array<Project | Project[]> = [];
  for (const project of projects) {
    if (project.kind !== "figma") items.push(project);
    else if (project === designs[0]) items.push(designs);
  }
  const spans = spansFor(items.length);
  return (
    <RevealGrid className={bento.grid}>
      {items.map((item, index) =>
        Array.isArray(item) ? (
          <DesignCarousel key="designs" projects={item} span={spans[index]} casePath={work.path} />
        ) : (
          <ProjectCard key={item.name} project={item} span={spans[index]} casePath={work.path} />
        ),
      )}
    </RevealGrid>
  );
}
