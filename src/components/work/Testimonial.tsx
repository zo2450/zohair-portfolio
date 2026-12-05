import type { ReactNode } from "react";
import styles from "./Testimonial.module.scss";

/** A short quote in a case study, with who said it underneath. */
export function Testimonial({ children, name, title }: { children: ReactNode; name: string; title?: string }) {
  return (
    <figure className={styles.figure}>
      <blockquote className={styles.quote}>{children}</blockquote>
      <figcaption className={styles.caption}>
        <span className={styles.name}>{name}</span>
        {title && <span>, {title}</span>}
      </figcaption>
    </figure>
  );
}
