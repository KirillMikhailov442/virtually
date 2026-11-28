"use client";

import { useRef, type ReactNode } from "react";

import styles from "./scroll-reveal-section.module.scss";
import { useScrollReveal } from "./use-scroll-reveal";

interface ScrollRevealSectionProps {
  children: ReactNode;
  className: string;
  headingId: string;
  id: string;
}

export function ScrollRevealSection({ children, className, headingId, id }: ScrollRevealSectionProps) {
  const scope = useRef<HTMLElement>(null);

  useScrollReveal(scope);

  return (
    <section ref={scope} aria-labelledby={headingId} className={`${styles.section} ${className}`} id={id} tabIndex={-1}>
      {children}
    </section>
  );
}
