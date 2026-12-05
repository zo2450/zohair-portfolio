import { about, work } from "@/resources";
import { ProjectCard } from "@/components/work/ProjectCard";
import { DesignCarousel } from "@/components/work/DesignCarousel";
import bento from "@/components/work/WorkBento.module.scss";
import { InternshipsCard } from "./InternshipsCard";
import { SkillsCard } from "./SkillsCard";
import { RevealGrid } from "@/components/work/RevealGrid";

const INTERNSHIPS = ["AMD", "Microsoft", "IBM"];

/**
 * Home page bento, same look as the Projects page:
 * AIPPT (big) + Figma projects carousel | skills carousel + last three internships (big).
 */
export function HomeBento() {
  const aippt = work.projects.find((project) => project.name === "AIPPT");
  const designs = work.projects.filter((project) => project.kind === "figma" && !project.draft);
  const internships = INTERNSHIPS.map((company) =>
    about.work.experiences.find((experience) => experience.company === company),
  )
    .filter((experience) => experience !== undefined)
    .map(({ company, role, timeframe, headline, logo, logoIcon, logoText, logoColor }) => ({
      company,
      role,
      timeframe,
      headline,
      logo,
      logoIcon,
      logoText,
      logoColor,
    }));

  return (
    <RevealGrid className={bento.grid}>
      {aippt && <ProjectCard project={aippt} span={2} casePath={work.path} headingLevel="h3" />}
      {designs.length > 0 && (
        <DesignCarousel projects={designs} span={1} casePath={work.path} headingLevel="h3" />
      )}
      <SkillsCard span={1} />
      <InternshipsCard items={internships} span={2} />
    </RevealGrid>
  );
}
