"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./BeforeAfter.module.scss";

/**
 * Before/after comparison: the "after" image sits underneath, the "before" image is clipped on
 * top, and a range input (full size, invisible) moves the split. Arrow keys work through the input.
 */
export function BeforeAfter({
  before,
  after,
  alt,
  caption,
  width = 1920,
  height = 1200,
}: {
  before: string;
  after: string;
  /** What the screenshots show, e.g. "Home page" */
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  const [position, setPosition] = useState(50);

  return (
    <figure className={styles.figure}>
      <div className={styles.frame} style={{ aspectRatio: `${width} / ${height}`, ["--pos" as string]: `${position}%` }}>
        <Image src={after} alt={`${alt}, after the redesign`} fill sizes="(max-width: 768px) 100vw, 960px" className={styles.image} />
        <div className={styles.before} aria-hidden="true">
          <Image src={before} alt="" fill sizes="(max-width: 768px) 100vw, 960px" className={styles.image} />
        </div>
        <span className={`${styles.tag} ${styles.tagBefore}`} aria-hidden="true">
          Before
        </span>
        <span className={`${styles.tag} ${styles.tagAfter}`} aria-hidden="true">
          After
        </span>
        <span className={styles.handle} aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className={styles.range}
          aria-label={`${alt}: drag to compare before and after`}
          aria-valuetext={`${position}% before`}
        />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
