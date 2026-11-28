import type { ReactNode } from "react";
import { Card } from "@chakra-ui/react";

import styles from "./features-section.module.scss";

interface FeatureCardProps {
  title: string;
  description: string;
  children: ReactNode;
  variant: "chat" | "participants" | "recording";
}

export function FeatureCard({ children, description, title, variant }: FeatureCardProps) {
  return (
    <Card.Root as="article" className={styles.card} data-feature={variant} data-scroll-reveal unstyled>
      <div aria-hidden="true">{children}</div>
      <div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
      </div>
    </Card.Root>
  );
}
