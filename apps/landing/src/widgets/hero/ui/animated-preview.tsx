"use client";

import { useRef, type ReactNode } from "react";

import { usePreviewMotion } from "../hooks/use-preview-motion";
import styles from "./call-preview.module.scss";

interface AnimatedPreviewProps {
  children: ReactNode;
}

export function AnimatedPreview({ children }: AnimatedPreviewProps) {
  const scope = useRef<HTMLDivElement>(null);

  usePreviewMotion(scope);

  return (
    <div ref={scope} aria-hidden="true" className={styles.preview}>
      {children}
    </div>
  );
}
