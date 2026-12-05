"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { Icon } from "@once-ui-system/core";
import type { Project } from "@/types";
import bento from "./WorkBento.module.scss";
import styles from "./DesignCarousel.module.scss";
import { ProjectCard } from "./ProjectCard";

const ROTATE_MS = 7000;

/**
 * One bento cell that cycles through the Figma projects. Every slide is stacked in the same
 * grid area, so the cell is as tall as the longest one and nothing jumps when you switch.
 */
export function DesignCarousel({
  projects,
  span,
  casePath,
  headingLevel = "h2",
}: {
  projects: Project[];
  span: number;
  casePath: string;
  headingLevel?: "h2" | "h3";
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = projects.length;

  // Advance every ROTATE_MS. Pauses while hovered or focused, and never runs for reduced motion.
  // Depends on `index` so a manual click restarts the full 7 seconds.
  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [count, paused, index]);

  if (count === 1) {
    return <ProjectCard project={projects[0]} span={span} casePath={casePath} headingLevel={headingLevel} />;
  }

  const go = (step: number) => setIndex((current) => (current + step + count) % count);
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  };

  return (
    <div className={`${bento.cell} ${styles.cell}`} style={{ gridColumn: `span ${span}` }}>
      <section
        className={styles.track}
        aria-roledescription="carousel"
        aria-label="Design projects"
        onKeyDown={onKeyDown}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
      >
        {projects.map((project, i) => (
          <div
            key={project.name}
            className={styles.slide}
            data-active={i === index || undefined}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${project.name}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <ProjectCard project={project} span={span} casePath={casePath} headingLevel={headingLevel} bare />
          </div>
        ))}
        <div className={styles.controls}>
          <button type="button" className={styles.button} onClick={() => go(-1)} aria-label="Previous design project">
            <Icon name="chevronLeft" size="xs" />
          </button>
          <span className={styles.count} aria-live={paused ? "polite" : "off"}>
            {index + 1} / {count}
          </span>
          <button type="button" className={styles.button} onClick={() => go(1)} aria-label="Next design project">
            <Icon name="chevronRight" size="xs" />
          </button>
        </div>
      </section>
    </div>
  );
}
